export default function WeatherCard({ title, children }) {
  return (
    <div className="weather-card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}