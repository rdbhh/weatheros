// WMO weather codes grouped the way the sky looks.
export function kind(code) {
  if (code <= 1) return "clear";
  if (code === 2) return "partly";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if (code >= 71 && code <= 77) return "snow";
  if (code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  return "rain"; // drizzle, rain, freezing rain, showers
}

// The page background: a sky palette plus the effects drawn on top of it.
export function sky(code, isDay) {
  const k = kind(code);
  if (k === "storm") return { palette: "storm", effects: ["clouds", "rain", "flash"] };
  if (!isDay) {
    if (k === "rain") return { palette: "night", effects: ["clouds", "rain"] };
    if (k === "snow") return { palette: "night", effects: ["snow"] };
    if (k === "clear") return { palette: "night", effects: ["stars"] };
    return { palette: "night", effects: ["stars", "clouds"] };
  }
  if (k === "clear") return { palette: "day", effects: ["sun"] };
  if (k === "partly") return { palette: "day", effects: ["sun", "clouds"] };
  if (k === "rain") return { palette: "rain", effects: ["clouds", "rain"] };
  if (k === "snow") return { palette: "snow", effects: ["snow"] };
  return { palette: "overcast", effects: ["clouds"] };
}
