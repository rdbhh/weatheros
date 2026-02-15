// src/front/exa/components/StatCard.jsx
import React from "react";

const StatCard = ({ title, value, hint }) => {
  return (
    <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-md w-full transition-transform hover:scale-105 duration-300">
      <div className="text-sm font-semibold text-gray-600">{title}</div>
      <div className="flex items-center gap-3 mt-3">
        <div className="text-3xl font-bold text-blue-700">{value}</div>
        {hint && (
          <div className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
            {hint}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
