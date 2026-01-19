'use client';
import { useState } from 'react';
import SearchBar from './Components/SearchBar/SearchBar';
import Background from './Components/background/background';

export default function WeatherPage() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const getWeatherData = async (city: string) => {
    setLoading(true);
    try {
      // Metric units zaroori hain Celsius ke liye
      const res = await fetch(`/api/weather?city=${city}&units=metric`);
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      alert("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  // Logic to extract data for Background
  const temp = weather?.main?.temp ?? null;
  const condition = weather?.weather?.[0]?.main ?? "Default";
  const iconCode = weather?.weather?.[0]?.icon || "";
  const isDay = iconCode.endsWith('d'); // Agar 'd' par khatam ho raha hai toh Din hai

  return (
    <Background temp={temp} condition={condition} isDay= {isDay}>
      {/* IMPORTANT: Is div ka background TRANSPARENT hona chahiye */}
      <div className="min-h-screen text-white flex flex-col items-center justify-center font-sans p-5 bg-transparent">
        
        {/* Header */}
        <div className='flex justify-between items-center absolute left-4 right-4 top-4'>
           <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
              SkyCast ☁️
           </h1>
           <SearchBar onSearch={getWeatherData} />
        </div>

        {/* Weather Card with Glassmorphism */}
        {weather && (
          <div className="mt-8 p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl text-center w-full max-w-sm">
            <h2 className="text-3xl font-bold">{weather.name}</h2>
            <h3 className="text-7xl font-black my-4">{Math.round(weather.main.temp)}°C</h3>
            <p className="capitalize text-xl opacity-80">{weather.weather[0].description}</p>
            
            <div className="flex justify-around mt-8 pt-6 border-t border-white/10">
              <div className="flex flex-col text-center">
                <span className="text-xs opacity-60 uppercase">Humidity</span>
                <span className="text-lg font-bold">{weather.main.humidity}%</span>
              </div>
              <div className="flex flex-col text-center">
                <span className="text-xs opacity-60 uppercase">Wind</span>
                <span className="text-lg font-bold">{weather.wind.speed} m/s</span>
              </div>
            </div>
          </div>
        )}

        {loading && <p className="animate-pulse">Fetching clouds...</p>}
      </div>
    </Background>
  );
}