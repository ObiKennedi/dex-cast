'use client';

import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { gsap } from 'gsap';
import Logo from '@/components/Logo';
import GlassCard from '@/components/GlassCard';
import SearchBar from '@/components/SearchBar';
import WeatherCard from '@/components/WeatherCard';

export default function HomePage() {
  const rootRef = useRef(null);
  const [location, setLocation] = useState(null); // { name, lat, lon }
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!rootRef.current) return;
    gsap.fromTo(rootRef.current.querySelectorAll('[data-anim]'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power2.out' });
  }, []);

  useEffect(() => {
    if (!location) return;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`/api/weather?lat=${location.lat}&lon=${location.lon}`);
        setWeather(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load weather.');
      } finally {
        setLoading(false);
      }
    })();
  }, [location]);

  const useMyLocation = () => {
    if (!navigator.geolocation) return setError('Geolocation not supported');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLocation({ name: 'My location', lat, lon });
      },
      (err) => setError(err.message || 'Failed to get location'),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div ref={rootRef} className="page-root">
      <header className="page-header">
        <div className="heading" data-anim>
          <Logo />
          <h1>Dex-cast</h1>
          <p>Dark. Fast. Lagos-ready forecasts.</p>
        </div>

        <div className="header-actions" data-anim>
          <button onClick={useMyLocation}>Use my location</button>
          <SearchBar onSelect={(s) => setLocation({ name: `${s.name}, ${s.country}`, lat: s.lat, lon: s.lon })} />
        </div>
      </header>

      <main>
        <GlassCard>
          {loading && <p>Loading weather…</p>}
          {error && <p className="error">{error}</p>}

          {!loading && weather && (
            <div className="weather-grid" data-anim>
              <WeatherCard title="Current">
                <p>Temperature: {weather.current_weather.temperature}°C</p>
                <p>Wind speed: {weather.current_weather.windspeed} m/s</p>
                <p>Weather code: {weather.current_weather.weathercode}</p>
              </WeatherCard>

              <WeatherCard title="Today (summary)">
                <p>Max: {weather.daily.temperature_2m_max[0]}°C</p>
                <p>Min: {weather.daily.temperature_2m_min[0]}°C</p>
              </WeatherCard>

              <WeatherCard title="Next 12h (hourly)">
                <div className="hourly-scroll">
                  {weather.hourly.time.slice(0, 12).map((t, i) => (
                    <div className="hour" key={t}>
                      <div className="hour-time">{new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      <div className="hour-temp">{weather.hourly.temperature_2m[i]}°C</div>
                    </div>
                  ))}
                </div>
              </WeatherCard>

            </div>
          )}

          {!weather && !loading && <p className="muted">Pick a city or use your location.</p>}
        </GlassCard>
      </main>

      <footer className="page-footer">© {new Date().getFullYear()} Dex-cast</footer>
    </div>
  );
}