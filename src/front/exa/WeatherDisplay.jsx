// src/front/exa/components/WeatherDisplay.jsx
import React from "react";
import { WiDaySunny, WiRain, WiCloud } from "react-icons/wi";

const WeatherDisplay = ({ city, temperature, description, feelsLike, humidity, windSpeed }) => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  // Choose gradient based on description
  const bgClass = description?.includes("rain")
    ? "bg-gradient-to-br from-blue-600 via-blue-400 to-gray-500"
    : description?.includes("cloud")
    ? "bg-gradient-to-br from-gray-400 via-gray-500 to-gray-700"
    : "bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500";

  return (
    <div
      className={`${bgClass} text-white p-8 rounded-3xl shadow-xl w-full max-w-sm mx-auto transition-transform hover:scale-105 duration-300`}
    >
      <h2 className="text-2xl font-bold mb-1 capitalize drop-shadow">{city}</h2>
      <p className="text-white/80 mb-6">{today}</p>

      <div className="text-7xl font-bold mb-4 drop-shadow">{temperature}°</div>

      <div className="flex items-center gap-2 text-xl mb-6 capitalize">
        {description?.includes("sun") && <WiDaySunny className="text-yellow-300 text-3xl" />}
        {description?.includes("rain") && <WiRain className="text-blue-300 text-3xl" />}
        {description?.includes("cloud") && <WiCloud className="text-gray-300 text-3xl" />}
        <span className="drop-shadow">{description}</span>
      </div>

      <div className="space-y-2 text-white/90">
        <p>
          Feels like: <span className="font-semibold">{feelsLike}°</span>
        </p>
        <p>
          Humidity: <span className="font-semibold">{humidity}%</span>
        </p>
        <p className="flex items-center gap-2">
          💨 Wind: <span className="font-semibold">{windSpeed} m/s</span>
        </p>
      </div>
    </div>
  );
};

export default WeatherDisplay;
