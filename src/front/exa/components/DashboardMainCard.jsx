// src/front/exa/components/DashboardMainCard.jsx
import React from "react";

const DashboardMainCard = ({ city, temperature, description, feelsLike, humidity, windSpeed }) => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  return (
    <div className="bg-linear-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 text-white p-10 rounded-3xl shadow-2xl w-full transition-transform hover:scale-105 duration-300">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center text-4xl shadow-inner">
            ☁
          </div>
          <div>
            <h2 className="text-4xl font-extrabold leading-tight drop-shadow">
              {city || "—"}
            </h2>
            <p className="text-white/80 mt-1 text-sm">{today}</p>
            <p className="mt-3 text-lg text-white/90 capitalize">
              {description || ""}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-8xl font-extrabold drop-shadow">
            {temperature ?? "—"}°
          </div>
          <div className="text-sm mt-2 text-white/90">
            Feels like {feelsLike ?? "—"}°
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="bg-linear-gradient-to-r from-white via-blue-50 to-blue-100 rounded-2xl p-5 text-slate-700 shadow hover:shadow-lg transition">
          <div className="text-xs text-gray-500">Feels like</div>
          <div className="text-lg font-semibold">{feelsLike ?? "—"}°</div>
        </div>
        <div className="bg-linear-gradient-to-r from-white via-green-50 to-green-100 rounded-2xl p-5 text-slate-700 shadow hover:shadow-lg transition">
          <div className="text-xs text-gray-500">Humidity</div>
          <div className="text-lg font-semibold">{humidity ?? "—"}%</div>
        </div>
        <div className="bg-linear-gradient-to-r from-white via-purple-50 to-purple-100 rounded-2xl p-5 text-slate-700 shadow hover:shadow-lg transition">
          <div className="text-xs text-gray-500">Wind</div>
          <div className="text-lg font-semibold">{windSpeed ?? "—"} m/s</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMainCard;
