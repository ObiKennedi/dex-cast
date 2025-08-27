'use client';
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

export default function SearchBar({ onSelect }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (!q) return setResults([]);
    setLoading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      try {
        const res = await axios.get(`/api/geocode?q=${encodeURIComponent(q)}`);
        setResults(res.data.results || []);
      } catch (err) {
        console.error(err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer.current);
  }, [q]);

  return (
    <div className="searchbar">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search city (e.g. Lagos)"
      />

      {loading && <div className="search-loading">Searching…</div>}

      {results.length > 0 && (
        <ul className="search-results">
          {results.map((r) => (
            <li key={`${r.latitude}-${r.longitude}`} onClick={() => onSelect({ name: r.name, lat: r.latitude, lon: r.longitude, country: r.country })}>
              <strong>{r.name}</strong> {r.admin1 ? `— ${r.admin1}` : ''} <small>({r.country})</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}