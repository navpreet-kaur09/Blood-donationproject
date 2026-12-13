import { useState } from 'react';

const FIELDS = [
  ['requesterName', 'Your name', 'text'], ['requesterPhone', 'Your phone', 'tel'],
  ['requesterEmail', 'Your email', 'email'], ['requesterCity', 'Your city', 'text'],
  ['patientName', 'Patient name', 'text'], ['units', 'Units needed', 'number'],
  ['neededBy', 'Needed by', 'date'], ['hospitalId', 'Hospital ID', 'text'],
];

export default function DonorCard({ donor }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState('');

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (!/^[+]?[\d\s()-]{7,16}$/.test(data.requesterPhone)) {
      return setMessage('Please enter a valid phone number.');
    }
    try {
      const requests = JSON.parse(localStorage.getItem('jeevanBloodRequests')) || [];
      requests.unshift({
        ...data,
        id: `request_${Date.now()}`,
        hospitalId: data.hospitalId.trim().toUpperCase(),
        units: Number(data.units),
        donorId: donor.id, donorName: donor.name, donorGroup: donor.group, donorCity: donor.city,
        donorEmail: donor.email || '', donorPhone: donor.phone || '', donorAge: donor.age || '', donorGender: donor.gender || '',
        status: 'New',
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('jeevanBloodRequests', JSON.stringify(requests));
      setSent(true);
      setMessage('Request sent to the hospital dashboard.');
    } catch {
      setMessage('Could not send your request. Please try again.');
    }
  }

  return (
    <article className="donor-card">
      <div className="blood-badge">{donor.group}</div>
      <div className="donor-details">
        <h3>{donor.name}</h3>
        <p>Location: {donor.city}</p>
        <p className="available">{donor.isDemo ? 'Demo donor · fictional details' : 'Available donor'}</p>
      </div>
      <button type="button" className="btn primary request-blood-btn" onClick={() => setOpen(!open)}>Request blood</button>
      {open && (
        <form className="donor-request-form" onSubmit={submit}>
          <h4>Request blood from {donor.name}</h4>
          {FIELDS.map(([name, label, type]) => (
            <label key={name}>{label}
              <input name={name} type={type} required
                min={name === 'units' ? 1 : undefined} max={name === 'units' ? 10 : undefined}
                defaultValue={{ units: 1, hospitalId: 'HOSP-101' }[name]} />
            </label>
          ))}
          <label>Extra details (optional)<textarea name="details" rows="3" /></label>
          <p className="request-message" role="status">{message}</p>
          <button className="btn primary" disabled={sent}>{sent ? 'Request sent' : 'Send request to hospital'}</button>
        </form>
      )}
    </article>
  );
}
