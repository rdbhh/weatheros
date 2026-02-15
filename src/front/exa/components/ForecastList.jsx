import React from 'react'

const ForecastList = ({ forecast = [] }) => {
  // forecast: [{day, icon, high, low, chance}] optionally
  const sample = [
    { day: 'Today', icon: '☀️', high: '24', low: '18', chance: '20%' },
    { day: 'Tue', icon: '⛅', high: '27', low: '19', chance: '0%' },
    { day: 'Wed', icon: '🌧️', high: '21', low: '16', chance: '85%' },
    { day: 'Thu', icon: '⛅', high: '22', low: '17', chance: '45%' },
    { day: 'Fri', icon: '☀️', high: '28', low: '20', chance: '5%' },
    { day: 'Sat', icon: '☀️', high: '29', low: '21', chance: '20%' },
    { day: 'Sun', icon: '☁️', high: '25', low: '19', chance: '15%' },
  ]

  const list = forecast.length ? forecast : sample

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm w-full">
      <div className="text-sm font-semibold mb-3">7-Day Forecast</div>
      <div className="space-y-3">
        {list.map((f, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="w-20 text-sm text-gray-600">{f.day}</div>
            <div className="flex items-center gap-3">
              <div className="text-xl">{f.icon}</div>
              <div className="text-sm text-gray-700">{f.high}°</div>
              <div className="text-xs text-gray-400">{f.low}°</div>
            </div>
            <div className="text-xs text-gray-400 w-12 text-right">{f.chance}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ForecastList
