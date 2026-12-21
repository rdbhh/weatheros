import { ArrowUpIcon, DropIcon, GaugeIcon, LeafIcon, StarIcon, SunHorizonIcon, SunIcon, WindIcon } from "@phosphor-icons/react";
import { aqiLabel, compass, deg, hour, placeLabel, uvLabel, weekday } from "../format";
import WeatherIcon from "./WeatherIcon";

const minutes = (time) => Number(time.slice(11, 13)) * 60 + Number(time.slice(14, 16));
const clamp01 = (n) => Math.min(Math.max(n, 0), 1);

// The weather for one place: the hero, the details, the next 24 hours, then the week.
export default function Report({ place, weather, saved, saving, onToggleSave }) {
  const { current, hourly, daily, air_quality: air } = weather;
  const today = daily[0];

  // How far through the daylight we are, for the sun bar.
  const sunProgress = clamp01(
    (minutes(current.time) - minutes(today.sunrise)) / (minutes(today.sunset) - minutes(today.sunrise))
  );

  const weekMin = Math.min(...daily.map((d) => d.min));
  const weekMax = Math.max(...daily.map((d) => d.max));
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <article className="report">
      <section className="hero glass rise" style={{ "--i": 0 }}>
        <div className="hero__top">
          <div>
            <h1 className="hero__city">{place.name}</h1>
            <p className="hero__region">
              {placeLabel(place) && `${placeLabel(place)}. `}Local time {hour(current.time)}
            </p>
          </div>
          <button
            type="button"
            className={saved ? "btn btn--ghost" : "btn btn--accent"}
            aria-pressed={saved}
            aria-busy={saving || undefined}
            disabled={saving}
            onClick={onToggleSave}
          >
            <StarIcon weight={saved ? "fill" : "bold"} size={18} aria-hidden="true" />
            {saved ? "Saved" : "Save city"}
          </button>
        </div>

        <div className="hero__now">
          <WeatherIcon code={current.weather_code} isDay={current.is_day} className="hero__icon" size={132} />
          <p className="hero__temp" aria-label={`${Math.round(current.temperature)} degrees`}>
            {deg(current.temperature)}
          </p>
          <div className="hero__summary">
            <p className="hero__condition">{current.condition}</p>
            <p className="hero__line">Feels like {deg(current.feels_like)}</p>
            <p className="hero__line">
              <span className="hi">H {deg(today.max)}</span> <span className="lo">L {deg(today.min)}</span>
            </p>
          </div>
        </div>
      </section>

      <dl className="tiles">
        <Tile i={1} icon={<WindIcon size={18} weight="duotone" aria-hidden="true" />} label="Wind" value={Math.round(current.wind_speed)} unit="km/h">
          <span className="wind">
            <ArrowUpIcon
              size={16}
              weight="bold"
              aria-hidden="true"
              style={{ transform: `rotate(${current.wind_direction + 180}deg)` }}
            />
            From the {compass(current.wind_direction)}
          </span>
        </Tile>
        <Tile i={2} icon={<DropIcon size={18} weight="duotone" aria-hidden="true" />} label="Humidity" value={current.humidity} unit="%">
          <Meter value={current.humidity / 100} label={`${current.humidity}% humidity`} kind="water" />
        </Tile>
        <Tile i={3} icon={<SunIcon size={18} weight="duotone" aria-hidden="true" />} label="UV today" value={Math.round(today.uv_index_max)} note={uvLabel(today.uv_index_max)}>
          <Meter value={today.uv_index_max / 11} label={`UV ${uvLabel(today.uv_index_max)}`} kind="uv" />
        </Tile>
        <Tile
          i={4}
          icon={<LeafIcon size={18} weight="duotone" aria-hidden="true" />}
          label="Air quality"
          value={air?.european_aqi ?? "–"}
          note={air?.european_aqi != null ? aqiLabel(air.european_aqi) : "Not available"}
        >
          {air?.european_aqi != null && (
            <Meter value={air.european_aqi / 100} label={`Air quality ${aqiLabel(air.european_aqi)}`} kind="aqi" />
          )}
        </Tile>
        <Tile i={5} icon={<GaugeIcon size={18} weight="duotone" aria-hidden="true" />} label="Pressure" value={Math.round(current.pressure)} unit="hPa" />
        <Tile i={6} icon={<SunHorizonIcon size={18} weight="duotone" aria-hidden="true" />} label="Sunrise" value={hour(today.sunrise)} note={`Sunset ${hour(today.sunset)}`}>
          <Meter value={sunProgress} label="How far through the daylight" kind="sun" />
        </Tile>
      </dl>

      <section className="panel glass rise" style={{ "--i": 7 }} aria-labelledby="hours-title">
        <h2 id="hours-title">Next 24 hours</h2>
        <ol className="hours">
          {hourly.map((h, i) => (
            <li key={h.time} className={i === 0 ? "hours__slot hours__slot--now" : "hours__slot"}>
              <span className="hours__time">{i === 0 ? "Now" : hour(h.time)}</span>
              <WeatherIcon code={h.weather_code} isDay={h.is_day} size={30} className="hours__icon" />
              <span className="hours__temp">{deg(h.temperature)}</span>
              <span className="hours__rain" title="Chance of rain">
                <DropIcon size={12} weight="fill" aria-hidden="true" />
                {h.precipitation_probability}%
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel glass rise" style={{ "--i": 8 }} aria-labelledby="week-title">
        <h2 id="week-title">7-day forecast</h2>
        <ul className="week">
          {daily.map((d, i) => (
            <li key={d.date} className="week__row">
              <span className="week__day">{weekday(d.date, i)}</span>
              <span className="week__cond">
                <WeatherIcon code={d.weather_code} size={28} className="week__icon" />
                <span>{d.condition}</span>
              </span>
              <span className="week__rain">
                <DropIcon size={12} weight="fill" aria-hidden="true" />
                {d.precipitation_probability}%
              </span>
              <span className="week__temps">
                <span className="lo">{deg(d.min)}</span>
                <span className="range" aria-hidden="true">
                  <span
                    className="range__fill"
                    style={{ left: `${((d.min - weekMin) / span) * 100}%`, right: `${((weekMax - d.max) / span) * 100}%` }}
                  />
                </span>
                <span className="hi">{deg(d.max)}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function Tile({ i, icon, label, value, unit, note, children }) {
  return (
    <div className="tile glass rise" style={{ "--i": i }}>
      <dt className="tile__label">
        {icon}
        {label}
      </dt>
      <dd className="tile__value">
        {value}
        {unit && <span className="tile__unit">{unit}</span>}
      </dd>
      {note && <dd className="tile__note">{note}</dd>}
      {children && <dd className="tile__extra">{children}</dd>}
    </div>
  );
}

function Meter({ value, label, kind }) {
  return (
    <span className={`meter meter--${kind}`} role="img" aria-label={label}>
      <span className="meter__dot" style={{ left: `${clamp01(value) * 100}%` }} />
    </span>
  );
}

export function ReportSkeleton() {
  return (
    <div className="report" aria-busy="true" aria-label="Loading the weather">
      <div className="glass skel skel--hero" />
      <div className="tiles">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="glass skel skel--tile" />
        ))}
      </div>
      <div className="glass skel skel--panel" />
    </div>
  );
}
