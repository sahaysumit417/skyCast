interface WeatherProps {
  data: any;
}

export default function WeatherCard({ data }: WeatherProps) {
  return (
    <div className="mt-10 p-8 bg-white/20 backdrop-blur-md rounded-3xl border border-white/30 shadow-2xl text-white text-center w-full max-w-md">
      <h2 className="text-3xl font-bold">{data.name}</h2>
      <p className="text-lg opacity-80">{data.sys.country}</p>
      
      <div className="flex justify-center items-center my-4">
        <img 
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`} 
          alt="icon" 
        />
      </div>

      <h1 className="text-6xl font-black mb-2">{Math.round(data.main.temp)}°C</h1>
      <p className="text-xl capitalize italic">{data.weather[0].description}</p>

      <div className="grid grid-cols-2 gap-4 mt-8 border-t border-white/20 pt-6">
        <div>
          <p className="text-sm opacity-70">Humidity</p>
          <p className="text-xl font-semibold">{data.main.humidity}%</p>
        </div>
        <div>
          <p className="text-sm opacity-70">Wind Speed</p>
          <p className="text-xl font-semibold">{data.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}