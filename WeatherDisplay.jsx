
export default function WeatherDisplay({ data }) {
  const { name, sys, main, weather } = data;
  const condition = weather[0];
  return (
    <div className="weather">
      <h2>{name}, {sys?.country}</h2>
      <div>{Math.round(main.temp)}°C</div>
      <div>{condition.main} • Humidity: {main.humidity}%</div>
    </div>
  );
}
