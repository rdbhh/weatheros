import React from "react";

const WeatherDisplay = ({
  city,
  temperature,
  description,
  feelsLike,
  humidity,
  windSpeed
}) => {

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  return (
    <div className="bg-gradient-to-br from-blue-500 to-cyan-400 text-white p-10 rounded-3xl shadow-xl w-[350px] animate-fadeIn">

      <h2 className="text-2xl font-bold mb-1 capitalize">
        {city}
      </h2>

      <p className="text-white/80 mb-6">
        {today}
      </p>

      <div className="text-7xl font-bold mb-4">
        {temperature}°
      </div>

      <div className="text-xl mb-6 capitalize">
        {description}
      </div>

      <div className="space-y-2 text-white/90">

        <div>
          Feels like: {feelsLike}°
        </div>

        <div>
          Humidity: {humidity}%
        </div>

        <div className="flex items-center gap-2">
          💨 Wind: {windSpeed} m/s
        </div>

      </div>

    </div>
  );
};

export default WeatherDisplay;
