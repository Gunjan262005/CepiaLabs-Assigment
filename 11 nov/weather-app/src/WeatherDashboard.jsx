import { useEffect, useState } from "react";
import "./Weather.css";

export default function WeatherDashboard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch weather NO API KEY
  const fetchWeather = async () => {
    setLoading(true);

    try {
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=19.0760&longitude=72.8777&current_weather=true"
      );
      const data = await res.json();

      setWeather({
        temp: data.current_weather.temperature,
        wind: data.current_weather.windspeed,
        code: data.current_weather.weathercode,
      });
    } catch (e) {
      console.log("Error fetching weather:", e);
    }

    setLoading(false);
  };

  // Auto refresh every 5 min (300000ms)
  useEffect(() => {
    fetchWeather();

    const timer = setInterval(fetchWeather, 300000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div className="weather-container">
      <h1>🌤 Weather Dashboard</h1>

      {loading && <p className="loading">Loading...</p>}

      {!loading && weather && (
        <div className="weather-box">
          <h2>Temperature: {weather.temp}°C</h2>
          <p>💨 Wind Speed: {weather.wind} km/h</p>
        </div>
      )}

      <button className="refresh" onClick={fetchWeather}>
        Refresh
      </button>
    </div>
  );
}
