// Open-Meteo times are already in the city's own time ("2026-12-20T23:00"),
// so we read them as text instead of letting the browser shift them.

export const hour = (time) => time.slice(11, 16);

export const weekday = (date, index) => {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  return new Date(`${date}T12:00`).toLocaleDateString("en-GB", { weekday: "long" });
};

export const deg = (value) => `${Math.round(value)}°`;

export const placeLabel = (place) => [place.admin1, place.country].filter(Boolean).join(", ");

const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export const compass = (degrees) => COMPASS[Math.round(degrees / 45) % 8];

// Thresholds from the WHO UV index scale.
export const uvLabel = (uv) =>
  uv < 3 ? "Low" : uv < 6 ? "Moderate" : uv < 8 ? "High" : uv < 11 ? "Very high" : "Extreme";

// Bands of the European Air Quality Index.
export const aqiLabel = (aqi) =>
  aqi <= 20 ? "Good" : aqi <= 40 ? "Fair" : aqi <= 60 ? "Moderate" : aqi <= 80 ? "Poor" : aqi <= 100 ? "Very poor" : "Extremely poor";

export const samePlace = (a, b) =>
  a && b && Math.abs(a.latitude - b.latitude) < 0.001 && Math.abs(a.longitude - b.longitude) < 0.001;
