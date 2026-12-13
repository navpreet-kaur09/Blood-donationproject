/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const DonorContext = createContext(null);
export const useDonors = () => useContext(DonorContext);

function readSaved() {
  try {
    const list = JSON.parse(localStorage.getItem('jeevanDonors'));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function DonorProvider({ children }) {
  const [sample, setSample] = useState([]);
  const [saved, setSaved] = useState(readSaved);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    fetch('/donors.json')
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => { setSample(data); setStatus('success'); })
      .catch(() => setStatus('error'));
  }, [attempt]);

  const retry = useCallback(() => { setStatus('loading'); setAttempt((n) => n + 1); }, []);

  const addDonor = (donor) => {
    const next = [...saved, { ...donor, id: `donor_${Date.now()}`, available: true }];
    localStorage.setItem('jeevanDonors', JSON.stringify(next));
    setSaved(next);
  };

  const ids = new Set(saved.map((d) => d.id));
  const donors = [...saved, ...sample.filter((d) => !ids.has(d.id))].filter((d) => d.available !== false);

  return <DonorContext.Provider value={{ donors, status, retry, addDonor }}>{children}</DonorContext.Provider>;
}
