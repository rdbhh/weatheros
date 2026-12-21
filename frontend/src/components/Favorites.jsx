import { MapPinIcon, XIcon } from "@phosphor-icons/react";
import { samePlace } from "../format";

// The saved cities, as a row of chips under the search bar.
export default function Favorites({ favorites, status, current, onOpen, onRemove }) {
  if (status === "error") {
    return <p className="favs__note">Saved cities couldn’t load. Check that the backend and MySQL are running.</p>;
  }
  if (status === "loading") {
    return <p className="favs__note">Loading saved cities…</p>;
  }
  if (favorites.length === 0) {
    return <p className="favs__note">No saved cities yet. Open a city and press Save to keep it here.</p>;
  }

  return (
    <ul className="favs" aria-label="Saved cities">
      {favorites.map((fav) => {
        const isCurrent = samePlace(fav, current);
        return (
          <li key={fav.id} className={isCurrent ? "chip chip--current" : "chip"}>
            <button
              type="button"
              className="chip__open"
              aria-current={isCurrent ? "true" : undefined}
              onClick={() => onOpen(fav)}
            >
              <MapPinIcon size={16} weight={isCurrent ? "fill" : "regular"} aria-hidden="true" />
              {fav.name}
            </button>
            <button
              type="button"
              className="chip__remove"
              aria-label={`Remove ${fav.name} from saved cities`}
              onClick={() => onRemove(fav)}
            >
              <XIcon size={14} weight="bold" aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
