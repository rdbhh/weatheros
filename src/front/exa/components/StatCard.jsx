import React from 'react'

const StatCard = ({ title, value, hint }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm w-full">
      <div className="text-xs text-gray-400">{title}</div>
      <div className="flex items-center gap-2 mt-2">
        <div className="text-2xl font-bold">{value}</div>
        {hint && <div className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">{hint}</div>}
      </div>
    </div>
  )
}

export default StatCard
