import { useCallback, useEffect, useRef, useState } from "react";
import { getFavorites, getWeather, removeFavorite, saveFavorite } from "./api";
import { CrosshairIcon } from "@phosphor-icons/react";
import { samePlace } from "./format";
import { sky } from "./sky";
import Sky from "./components/Sky";
import CitySearch from "./components/CitySearch";
import Favorites from "./components/Favorites";
import Report, { ReportSkeleton } from "./components/Report";

// The open city lives in the URL (?lat=..&lon=..&name=..), so a refresh or a shared link keeps it.
function placeFromUrl() {
  const p = new URLSearchParams(window.location.search);
  const latitude = parseFloat(p.get("lat"));
  const longitude = parseFloat(p.get("lon"));
  if (Number.isNaN(latitude) || Number.isNaN(longitude)) return null;
  return {
    name: p.get("name") || "Your location",
    admin1: p.get("region") || null,
    country: p.get("country") || null,
    latitude,
    longitude,
  };
}

function placeToUrl(place, { replace = false } = {}) {
  const p = new URLSearchParams({ lat: place.latitude, lon: place.longitude, name: place.name });
  if (place.admin1) p.set("region", place.admin1);
  if (place.country) p.set("country", place.country);
  window.history[replace ? "replaceState" : "pushState"](null, "", `?${p}`);
}

export default function App() {
  const [place, setPlace] = useState(placeFromUrl);
  const [weather, setWeather] = useState(null);
  const [weatherStatus, setWeatherStatus] = useState(place ? "loading" : "empty"); // empty | loading | error | done
  const [weatherError, setWeatherError] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [favStatus, setFavStatus] = useState("loading");
  const [saving, setSaving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [toast, setToast] = useState(null); // { text, undo }
  const toastTimer = useRef();

  const load = useCallback(async (target) => {
    setWeatherStatus("loading");
    try {
      setWeather(await getWeather(target));
      setWeatherStatus("done");
    } catch (err) {
      setWeatherError(err.message);
      setWeatherStatus("error");
    }
  }, []);

  const open = (target) => {
    placeToUrl(target);
    setPlace(target);
  };

  useEffect(() => {
    if (place) load(place);
  }, [place, load]);

  useEffect(() => {
    const onBack = () => {
      const fromUrl = placeFromUrl();
      setPlace(fromUrl);
      if (!fromUrl) setWeatherStatus("empty");
    };
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);

  useEffect(() => {
    getFavorites()
      .then((list) => {
        setFavorites(list);
        setFavStatus("done");
        // First visit with no city chosen: open the first saved one.
        if (!placeFromUrl() && list.length > 0) {
          placeToUrl(list[0], { replace: true });
          setPlace(list[0]);
        }
      })
      .catch(() => setFavStatus("error"));
  }, []);

  const showToast = (text, undo) => {
    clearTimeout(toastTimer.current);
    setToast({ text, undo });
    toastTimer.current = setTimeout(() => setToast(null), 7000);
  };

  const savedMatch = favorites.find((f) => samePlace(f, place));

  const toggleSave = async () => {
    setSaving(true);
    try {
      if (savedMatch) {
        await remove(savedMatch);
      } else {
        const fav = await saveFavorite(place);
        setFavorites((list) => [...list, fav]);
      }
    } catch (err) {
      showToast(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Removing is undone, not confirmed: the city comes back with one click.
  const remove = async (fav) => {
    await removeFavorite(fav.id);
    setFavorites((list) => list.filter((f) => f.id !== fav.id));
    showToast(`${fav.name} removed from saved cities.`, async () => {
      setToast(null);
      const back = await saveFavorite(fav);
      setFavorites((list) => [...list, back]);
    });
  };

  const removeFromRail = (fav) => remove(fav).catch((err) => showToast(err.message));

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      showToast("This browser can’t share its location.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        open({ name: "Your location", latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      },
      () => {
        setLocating(false);
        showToast("Location was blocked. Search a city instead.");
      },
      { timeout: 10000 }
    );
  };

  const scene = weatherStatus === "done" && weather
    ? sky(weather.current.weather_code, weather.current.is_day)
    : { palette: "day", effects: ["sun"] };

  return (
    <div className="app" data-sky={scene.palette}>
      <Sky effects={scene.effects} />
      <header className="bar">
        <div className="container bar__inner">
          <a className="wordmark" href="/" aria-label="WeatherOS, home">
            WeatherOS
          </a>
          <CitySearch onPick={open} />
          <button type="button" className="btn btn--ghost" onClick={useMyLocation} disabled={locating} aria-busy={locating || undefined}>
            <CrosshairIcon size={18} weight="bold" aria-hidden="true" />
            <span className="hide-sm">{locating ? "Finding you…" : "My location"}</span>
          </button>
        </div>
        <nav className="container rail" aria-label="Saved cities">
          <Favorites
            favorites={favorites}
            status={favStatus}
            current={place}
            onOpen={open}
            onRemove={removeFromRail}
          />
        </nav>
      </header>

      <main className="container main">
        {weatherStatus === "empty" && (
          <section className="empty glass">
            <h1>Where are you looking?</h1>
            <p>Search a city above, or use your location, to see its weather for today and the week.</p>
            <button type="button" className="btn btn--accent" onClick={useMyLocation} disabled={locating}>
              <CrosshairIcon size={18} weight="bold" aria-hidden="true" />
              Use my location
            </button>
          </section>
        )}

        {weatherStatus === "loading" && <ReportSkeleton />}

        {weatherStatus === "error" && (
          <section className="empty glass" role="alert">
            <h1>No weather for {place?.name}</h1>
            <p>{weatherError}</p>
            <button type="button" className="btn btn--accent" onClick={() => load(place)}>
              Try again
            </button>
          </section>
        )}

        {weatherStatus === "done" && weather && (
          <Report
            place={place}
            weather={weather}
            saved={Boolean(savedMatch)}
            saving={saving}
            onToggleSave={toggleSave}
          />
        )}
      </main>

      <footer className="container foot">
        <p>
          Weather data by <a href="https://open-meteo.com/">Open-Meteo</a>, under CC BY 4.0. Temperatures in °C,
          wind in km/h.
        </p>
      </footer>

      <div className="toast" role="status" aria-live="polite">
        {toast && (
          <>
            <span>{toast.text}</span>
            {toast.undo && (
              <button type="button" className="toast__undo" onClick={toast.undo}>
                Undo
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
