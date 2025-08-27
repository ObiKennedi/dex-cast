import axios from 'axios';

export async function geocode(query) {
  // Using Open-Meteo's geocoding (no API key)
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
  const res = await axios.get(url, { timeout: 5000 });
  return res.data; // { results: [...] }
}

export async function fetchWeather(lat, lon) {
  // Open-Meteo weather endpoint. We'll request current, hourly (temperature, precip), daily summaries.
  const url = `https://api.open-meteo.com/v1/forecast`;
  const params = {
    latitude: lat,
    longitude: lon,
    timezone: 'Africa/Lagos',
    current_weather: true,
    hourly: ['temperature_2m', 'relativehumidity_2m', 'apparent_temperature', 'precipitation', 'windspeed_10m'].join(','),
    daily: ['temperature_2m_max', 'temperature_2m_min', 'sunrise', 'sunset', 'precipitation_sum'].join(','),
  };

  const res = await axios.get(url, { params, timeout: 7000 });
  return res.data;
}