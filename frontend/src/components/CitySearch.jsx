import { useEffect, useId, useState } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { searchCities } from "../api";
import { placeLabel } from "../format";

// A combobox: type two letters, pick a city with the mouse or the arrow keys.
export default function CitySearch({ onPick }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const listId = useId();

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) return; // the list is hidden below two letters
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus("loading");
      try {
        setResults(await searchCities(q, controller.signal));
        setStatus("done");
        setActive(-1);
      } catch (err) {
        if (err.name !== "AbortError") setStatus("error");
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const pick = (place) => {
    onPick(place);
    setQuery("");
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const place = results[active] ?? results[0];
      if (place) pick(place);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showList = open && query.trim().length >= 2;

  return (
    <div className="search">
      <label htmlFor={`${listId}-input`} className="visually-hidden">
        Search a city
      </label>
      <MagnifyingGlassIcon className="search__icon" size={18} weight="bold" aria-hidden="true" />
      <input
        id={`${listId}-input`}
        className="search__input"
        type="search"
        name="city"
        autoComplete="off"
        placeholder="Search a city…"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
      />
      {showList && (
        <ul id={listId} role="listbox" className="search__list">
          {status === "loading" && results.length === 0 && <li className="search__note">Looking…</li>}
          {status === "error" && <li className="search__note">Search isn’t working right now.</li>}
          {status === "done" && results.length === 0 && (
            <li className="search__note">No city called “{query.trim()}”.</li>
          )}
          {results.map((place, i) => (
            <li
              key={`${place.latitude},${place.longitude}`}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className="search__option"
              onMouseDown={(e) => {
                e.preventDefault();
                pick(place);
              }}
            >
              <span className="search__name">{place.name}</span>
              <span className="search__region">{placeLabel(place)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
