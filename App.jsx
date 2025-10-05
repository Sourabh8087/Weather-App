
import { useState } from 'react';
import {
  WiCloudy,
  WiDaySunny,
  WiFog,
  WiRain,
  WiSnow,
  WiThunderstorm
} from 'react-icons/wi';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const apiKey = process.env.REACT_APP_OPENWEATHER_KEY;

  const fetchWeather = async () => {
    if (!city) {
      setError('Please enter a city name');
      return;
    }
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message);
        return;
      }

      setWeather(data);
    } catch {
      setError('Unable to fetch weather data');
    }
  };

  const getWeatherIcon = (main) => {
    switch(main) {
      case 'Clouds':
        return <WiCloudy size={80} />;
      case 'Rain':
        return <WiRain size={80} />;
      case 'Snow':
        return <WiSnow size={80} />;
      case 'Thunderstorm':
        return <WiThunderstorm size={80} />;
      case 'Fog':
      case 'Mist':
      case 'Haze':
        return <WiFog size={80} />;
      default:
        return <WiDaySunny size={80} />;
    }
  };

  return (
    <div className="app">
      <div className="overlay">
        <div className="weather-container">
          <h1 className="title">Weather App</h1>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Enter city name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={fetchWeather}>Search</button>
          </div>

          {error && <p className="error">{error}</p>}

          {weather && (
            <div className="weather-info">
              <h2>{weather.name}</h2>
              <div className="icon">{getWeatherIcon(weather.weather[0].main)}</div>
              <p className="description">{weather.weather[0].description}</p>
              <h3>{Math.round(weather.main.temp)}°C</h3>
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind: {weather.wind.speed} m/s</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
