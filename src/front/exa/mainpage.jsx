import { useState } from "react";
import '../../index.css'
import DashboardMainCard from './components/DashboardMainCard'
import StatCard from './components/StatCard'
import RadarMap from './components/RadarMap'
import ForecastList from './components/ForecastList'

function MainPage() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const useMock = import.meta.env.VITE_USE_MOCK === 'true' || import.meta.env.DEV;

      if (useMock) {
        const resp = await fetch('/mock-weather.json');
        const data = await resp.json();
        setWeather(data);
      } else {
        const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        const response = await fetch(
          `${apiBase}/api/weather?city=${encodeURIComponent(city.trim())}`
        );

        if (!response.ok) {
          throw new Error("City not found");
        }

        const text = await response.text();
        const data = text ? JSON.parse(text) : {};
        setWeather(data);
      }
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-gradient-to-br from-pink-100 via-blue-100 to-purple-200 font-[Inter]">

      {/* HEADER */}
      <header className="bg-linear-gradient-to-r from-blue-500 to-indigo-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-4">
            <div className="bg-white text-blue-600 p-2 rounded-lg text-2xl shadow-md">☀️</div>
            <h1 className="text-2xl font-bold drop-shadow">WeatherOS</h1>
          </div>

          <div className="flex items-center gap-3">
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Search for cities, zip codes..."
              className="px-4 py-2 rounded-full border-2 border-blue-300 focus:outline-none focus:ring-2 focus:ring-pink-400 w-96 bg-white shadow"
            />

            <button
              onClick={fetchWeather}
              className="bg-linear-gradient-to-r from-pink-500 to-purple-500 text-white px-5 py-2 rounded-full hover:from-pink-600 hover:to-purple-600 transition font-semibold shadow"
            >
              Get Weather
            </button>
          </div>
        </div>
      </header>

      {/* MAIN GRID */}
      <main className="py-10">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8">
              <DashboardMainCard
                city={city || weather?.city}
                temperature={weather?.temperature}
                description={weather?.description}
                feelsLike={weather?.feels_like}
                humidity={weather?.humidity}
                windSpeed={weather?.wind_speed}
              />
              <div className="mt-6 grid grid-cols-3 gap-4">
                <StatCard title="Air Quality" value={weather?.air_quality ?? '42'} hint={"Good"} />
                <StatCard title="UV Index" value={weather?.uv_index ?? '4'} hint={"Moderate"} />
                <StatCard title="Sunrise / Sunset" value={weather ? `${weather.sunrise} / ${weather.sunset}` : '05:22 / 20:45'} />
              </div>
            </div>

            <div className="col-span-4 space-y-6">
              <RadarMap radar={weather?.radar} />
              <ForecastList forecast={weather?.forecast} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainPage;
