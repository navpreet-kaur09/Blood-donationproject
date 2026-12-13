import useDebounce from '../components/useDebounce.js';
import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDonors } from '../context/DonorContext.jsx';
import { GROUPS } from '../validate.js';
import DonorCard from './DonorCard.jsx';
import { FindInfo } from './Static.jsx';

export default function FindBlood() {
  const { group = '' } = useParams();
  const navigate = useNavigate();
  const { donors, status, retry } = useDonors();
  const [city, setCity] = useState('');

  const [name, setName] = useState('');
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(1);
  const search = useDebounce(name);

  const matches = useMemo(() => donors
    .filter((d) => (!group || d.group === group) && d.city.toLowerCase().includes(city.toLowerCase()) && d.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a[sort].localeCompare(b[sort])), [donors, group, city, search, sort]);
  const pages = Math.max(1, Math.ceil(matches.length / 6));
  const current = Math.min(page, pages);

  return (
    <main>
      <section className="page-header">
        <h1>Find Blood</h1>
        <p>Search for available blood donors and blood banks near your location.</p>
      </section>
      <section className="search-section">
      <div className="search-form">
        <select aria-label="Blood group" value={group}
          onChange={(e) => navigate(e.target.value ? `/find/${encodeURIComponent(e.target.value)}` : '/find')}>
          <option value="">All groups</option>
          {GROUPS.map((g) => <option key={g}>{g}</option>)}
        </select>
        <select aria-label="City" value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">Select City</option>
          {[...new Set(donors.map((d) => d.city))].sort().map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="search-form">
        <input aria-label="Donor name" placeholder="Search by name" value={name} onChange={(e) => { setName(e.target.value); setPage(1); }} />
        <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name">Sort by name</option>
          <option value="city">Sort by city</option>
          <option value="group">Sort by blood group</option>
        </select>
      </div>
      <h3 className="results-heading">Available Donors</h3>
      {status === 'loading' && <p>Loading donors…</p>}
      {status === 'error' && <p role="alert">Could not load donors. <button onClick={retry}>Retry</button></p>}
      {status === 'success' && matches.length === 0 && <p>No donors found. Try a different group or city.</p>}
      <div className="results-grid">
        {matches.slice((current - 1) * 6, current * 6).map((d) => <DonorCard key={d.id} donor={d} />)}
      </div>
      {pages > 1 && (
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
          <button className="btn secondary" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
          <span>Page {current} of {pages}</span>
          <button className="btn secondary" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
        </div>
      )}
      </section>
      <FindInfo />
    </main>
  );
}
