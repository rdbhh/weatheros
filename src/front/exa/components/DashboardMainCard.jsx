import React from 'react'

const DashboardMainCard = ({ city, temperature, description, feelsLike, humidity, windSpeed }) => {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })

  return (
    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-8 rounded-3xl shadow-xl w-full">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-20 h-20 bg-white/20 rounded-xl flex items-center justify-center text-3xl">☁</div>
          <div>
            <h2 className="text-4xl font-bold leading-tight">{city || '—'}</h2>
            <p className="text-white/80 mt-1">{today}</p>
            <p className="mt-3 text-white/90">{description || ''}</p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-7xl font-extrabold">{temperature ?? '—'}°</div>
          <div className="text-sm mt-2 text-white/90">Feels like {feelsLike ?? '—'}°</div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 text-slate-700">
          <div className="text-xs text-gray-500">Feels like</div>
          <div className="text-lg font-semibold">{feelsLike ?? '—'}°</div>
        </div>

        <div className="bg-white rounded-2xl p-4 text-slate-700">
          <div className="text-xs text-gray-500">Humidity</div>
          <div className="text-lg font-semibold">{humidity ?? '—'}%</div>
        </div>

        <div className="bg-white rounded-2xl p-4 text-slate-700">
          <div className="text-xs text-gray-500">Wind</div>
          <div className="text-lg font-semibold">{windSpeed ?? '—'} m/s</div>
        </div>
      </div>
    </div>
  )
}

export default DashboardMainCard
