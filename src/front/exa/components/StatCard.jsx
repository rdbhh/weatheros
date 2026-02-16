// src/front/exa/components/StatCard.jsx
import React from "react";

const StatCard = ({ title, value, hint }) => {
  // Pick gradient based on title for variety
  const gradientClass =
    title?.toLowerCase().includes("air")
      ? "bg-gradient-to-br from-green-100 via-blue-100 to-teal-200"
      : title?.toLowerCase().includes("uv")
      ? "bg-gradient-to-br from-yellow-100 via-orange-100 to-red-200"
      : title?.toLowerCase().includes("sun")
      ? "bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-200"
      : "bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100";

  return (
    <div
      className={`${gradientClass} rounded-2xl p-6 shadow-md w-full transition-transform hover:scale-105 duration-300`}
    >
      <div className="text-sm font-semibold text-gray-700">{title}</div>
      <div className="flex items-center gap-3 mt-3">
        <div className="text-3xl font-bold text-blue-700 drop-shadow">{value}</div>
        {hint && (
          <div className="text-xs px-3 py-1 rounded-full bg-white/70 text-gray-700 font-medium shadow-sm">
            {hint}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
