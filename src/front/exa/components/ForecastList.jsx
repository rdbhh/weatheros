// src/front/exa/components/ForecastList.jsx
import React from "react";

const ForecastList = ({ forecast = [] }) => {
  if (!forecast || forecast.length === 0) {
    return (
      <div className="bg-linear-gradient-to-r from-pink-100 via-purple-100 to-blue-100 rounded-3xl shadow-xl p-6 w-full max-w-lg mx-auto text-center text-gray-600">
        <p className="italic">No forecast data yet. Search for a city to load weather.</p>
      </div>
    );
  }

  return (
    <div className="bg-linear-gradient-to-r from-indigo-100 via-blue-100 to-cyan-100 rounded-3xl shadow-xl p-6 w-full max-w-lg mx-auto">
      <h3 className="text-lg font-bold text-blue-700 mb-4">7-Day Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {forecast.map((f, i) => (
          <div
            key={i}
            className="bg-linear-gradient-to-r from-yellow-100 via-orange-100 to-pink-100 rounded-xl p-4 shadow hover:scale-105 transition-transform duration-300"
          >
            <div className="text-sm font-semibold text-gray-700">{f.day}</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-2xl">{f.icon}</span>
              <span className="text-gray-800 font-bold">{f.high}°</span>
              <span className="text-gray-500 text-xs">{f.low}°</span>
            </div>
            <div className="text-xs text-gray-600 mt-1">Chance: {f.chance}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;
