import { useEffect, useState } from 'react';
import useDebounce from './useDebounce.js';

const API = import.meta.env.VITE_GEO_API;

// City suggestions from the Open-Meteo geocoding API (third party)
export default function CityInput({ value, onChange }) {
  const query = useDebounce(value.trim());
  const [result, setResult] = useState({ query: '', cities: [], error: false });
  const [attempt, setAttempt] = useState(0);
  const loading = query.length >= 3 && result.query !== query;

  useEffect(() => {
    if (query.length < 3) return undefined;
    const controller = new AbortController();
    fetch(`${API}?name=${encodeURIComponent(query)}&count=5`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => setResult({ query, cities: [...new Set((data.results || []).map((r) => r.name))], error: false }))
      .catch((err) => err.name !== 'AbortError' && setResult({ query, cities: [], error: true }));
    return () => controller.abort();
  }, [query, attempt]);

  return (
    <div className="form-group">
      <label htmlFor="city">City</label>
      <input id="city" name="city" list="cities" placeholder="Your city" value={value} onChange={onChange} />
      <datalist id="cities">{result.cities.map((c) => <option key={c} value={c} />)}</datalist>
      {loading && <small>Searching cities…</small>}
      {result.error && !loading && (
        <small role="alert">Suggestions unavailable. <button type="button" onClick={() => { setResult({ query: '', cities: [], error: false }); setAttempt(attempt + 1); }}>Retry</button></small>
      )}
    </div>
  );
}
