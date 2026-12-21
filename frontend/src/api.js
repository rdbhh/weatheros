// Every call to the Laravel backend goes through here.
const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API}/api${path}`, {
      ...options,
      headers: { Accept: "application/json", "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    throw new Error("Can’t reach the server. Is the Laravel backend running?");
  }

  if (response.status === 204) return null;
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.message || `The server answered ${response.status}.`);
  return body;
}

export const searchCities = (query, signal) =>
  request(`/cities?q=${encodeURIComponent(query)}`, { signal });

export const getWeather = ({ latitude, longitude }) =>
  request(`/weather?lat=${latitude}&lon=${longitude}`);

export const getFavorites = () => request("/favorites");

export const saveFavorite = (place) =>
  request("/favorites", { method: "POST", body: JSON.stringify(place) });

export const removeFavorite = (id) => request(`/favorites/${id}`, { method: "DELETE" });
