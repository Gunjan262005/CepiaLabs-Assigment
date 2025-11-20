import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  // ---- MOCK WEATHER (NO API) ----
  const getFakeWeather = () => {
    const temp = (Math.random() * (35 - 15) + 15).toFixed(1);
    const humidity = Math.floor(Math.random() * (90 - 40) + 40);
    const wind = (Math.random() * (20 - 5) + 5).toFixed(1);

    return {
      city: "Delhi",
      temperature: temp,
      humidity: humidity,
      windSpeed: wind,
      condition: "Sunny ☀️"
    };
  };

  const loadWeather = () => {
    setLoading(true);
    setTimeout(() => {
      const data = getFakeWeather();
      setWeather(data);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    loadWeather();
  }, []);

  return (
    <div className="weather-container">
      <h1 className="title">☁️ Weather Dashboard</h1>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="card">
          <h2>{weather.city}</h2>
          <p className="temp">{weather.temperature}°C</p>
          <p>Condition: {weather.condition}</p>
          <p>Humidity: {weather.humidity}%</p>
          <p>Wind Speed: {weather.windSpeed} km/h</p>
        </div>
      )}

      <button className="btn" onClick={loadWeather}>
        Refresh
      </button>
    </div>
  );
}
