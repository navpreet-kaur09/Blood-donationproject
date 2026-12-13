import { useEffect, useRef, useState } from 'react';
import Modal from '../components/Modal.jsx';
import { useToast } from '../components/Toast.jsx';
import { useDonors } from '../context/DonorContext.jsx';
import { GROUPS } from '../validate.js';

const HOSPITALS = {
  'HOSP-101': 'GMCH-32 Demo Hospital',
  'PGI-CHD-102': 'PGIMER Chandigarh Demo',
  'AIIMS-DEL-01': 'AIIMS Delhi Demo Hospital',
  'GOV-HOSP-2024': 'District Civil Hospital Mohali Demo',
  'JEEVAN-CHD-01': 'Jeevan Demo Blood Bank Chandigarh',
  'JEEVAN-MOH-02': 'Jeevan Demo Blood Bank Mohali',
  'JEEVAN-LDH-03': 'Jeevan Demo Blood Bank Ludhiana'
};
const DAY = 86400000;
const inDays = (n) => new Date(Date.now() + n * DAY).toISOString().split('T')[0];
const daysLeft = (date) => Math.ceil((new Date(date).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY);
const batch = (id, bloodGroup, component, units, days, location) => ({ id, bloodGroup, component, units, expiry: inDays(days), location });
const INVENTORY = [
  batch('inv_1', 'A+', 'Whole Blood', 14, 28, 'Cold Storage 1 - Rack A'),
  batch('inv_2', 'O+', 'Packed Red Cells', 18, 35, 'Cold Storage 1 - Rack B'),
  batch('inv_3', 'B+', 'Platelets', 3, 5, 'Platelet Agitator 1'),
  batch('inv_4', 'AB+', 'Fresh Frozen Plasma', 10, 90, 'Deep Freezer -25C'),
  batch('inv_5', 'O-', 'Whole Blood', 2, 21, 'Emergency Reserve Unit'),
  batch('inv_6', 'B-', 'Packed Red Cells', 6, 30, 'Cold Storage 2 - Rack D'),
];
const CAMPS = [
  { id: 'camp_1', name: 'Community Lifesaver Blood Drive', organizer: 'Rotary Club & GMCH', date: inDays(8), timing: '09:00 AM – 04:00 PM', venue: 'Sector 17 Plaza, Chandigarh', target: 120 },
  { id: 'camp_2', name: 'Youth Blood Donation Drive', organizer: 'NSS & Jeevan Team', date: inDays(18), timing: '10:00 AM – 03:30 PM', venue: 'Panjab University Campus', target: 80 },
];
const COMPONENTS = ['Whole Blood', 'Packed Red Cells', 'Platelets', 'Fresh Frozen Plasma'];
const STATUSES = ['Eligible', 'Donated (Resting)', 'Deferred'];
const NEXT = { New: 'Contacted', Contacted: 'Connected', Connected: 'Completed' };
const CAMP_FIELDS = [['name', 'Camp / Drive Name'], ['organizer', 'Organized By / Department'], ['date', 'Date of Camp', 'date'], ['timing', 'Operating Timings'], ['venue', 'Venue & Full Address'], ['target', 'Target Units (Bags)', 'number']];

function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}

const Pick = ({ all, options, ...props }) => (
  <select className="filter-input" {...props}>
    {all && <option value="">{all}</option>}
    {options.map((o) => <option key={o}>{o}</option>)}
  </select>
);

const Card = ({ title, note, children }) => (
  <div className="dashboard-card">
    <div className="card-title-bar"><h3>{title}</h3><p>{note}</p></div>
    {children}
  </div>
);

const Table = ({ heads, children }) => (
  <div className="hospital-table-wrapper">
    <table className="hospital-table">
      <thead><tr>{heads.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);

const Empty = ({ show, text }) => show && <div className="empty-state-notice"><h4>{text}</h4></div>;

export default function Hospital() {
  const { donors: registered } = useDonors();
  const [session, setSession] = useStored('jeevanHospitalSession', null);
  const [inventory, setInventory] = useStored('jeevanHospitalInventory', INVENTORY);
  const [camps, setCamps] = useStored('jeevanHospitalCamps', CAMPS);
  const [statuses, setStatuses] = useStored('jeevanHospitalDonorStatus', {});
  const [requests, setRequests] = useStored('jeevanBloodRequests', []);
  const [tab, setTab] = useState('inventory');
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState({ group: '', status: '', search: '', donorGroup: '', donorStatus: '' });
  const [error, setError] = useState('');
  const [doomed, setDoomed] = useState(null);
  const toast = useToast();
  const formRef = useRef(null);
  const set = (key) => (e) => setFilter({ ...filter, [key]: e.target.value });
  const read = (e) => {
    e.preventDefault();
    return Object.fromEntries(new FormData(e.target));
  };

  function verify(e) {
    const id = read(e).governmentId.trim().toUpperCase();
    if (!/^[A-Z0-9_-]{4,20}$/.test(id)) return setError('Please enter a valid Hospital ID, e.g. HOSP-101.');
    setError('');
    setSession({ verified: true, hospitalId: id, hospitalName: HOSPITALS[id] || `${id} Blood Care & Transfusion Center` });
  }

  function saveBatch(e) {
    const data = read(e);
    const item = { ...data, units: Number(data.units), location: data.location.trim() || 'Cold Storage 1', id: editing?.id || `inv_${Date.now()}` };
    setInventory(editing ? inventory.map((i) => (i.id === item.id ? item : i)) : [item, ...inventory]);
    setEditing(null);
    e.target.reset();
    toast(editing ? 'Stock batch updated' : 'Stock batch added');
  }

  function addCamp(e) {
    const data = read(e);
    setCamps([{ ...data, target: Number(data.target), id: `camp_${Date.now()}`, status: 'Scheduled' }, ...camps]);
    e.target.reset();
    toast('Donation camp scheduled');
  }

  const donors = registered.map((d) => ({ ...d, status: 'Eligible', lastDonation: 'Never Donated', ...statuses[d.name.trim().toLowerCase()] }));
  const setDonor = (donor, change) => {
    const key = donor.name.trim().toLowerCase();
    setStatuses({ ...statuses, [key]: { ...statuses[key], ...change } });
  };
  function donated(d) {
    if (!window.confirm(`Record a donation by ${d.name} today?`)) return;
    setDonor(d, { status: STATUSES[1], lastDonation: inDays(0) });
    if (window.confirm(`Add 1 unit of ${d.group} to inventory?`)) {
      setInventory([batch(`inv_${Date.now()}`, d.group, 'Whole Blood', 1, 35, 'Fresh Collection Intake'), ...inventory]);
    }
  }

  const stock = inventory.filter((i) => {
    const left = daysLeft(i.expiry);
    const match = { '': true, 'In Stock': left > 0 && i.units >= 5, Low: left > 0 && i.units < 5, Expired: left <= 0 };
    return (!filter.group || i.bloodGroup === filter.group) && match[filter.status];
  });
  const pill = (i) => {
    const left = daysLeft(i.expiry);
    if (left < 0) return ['expired', 'Expired'];
    if (left <= 7) return ['expired', `Expiring (${left}d)`];
    return i.units < 5 ? ['low', `Low (${i.units} left)`] : ['available', `In Stock (${left}d left)`];
  };
  const shownDonors = donors.filter((d) => (
    `${d.name} ${d.phone || ''}`.toLowerCase().includes(filter.search.toLowerCase())
    && (!filter.donorGroup || d.group === filter.donorGroup)
    && (!filter.donorStatus || d.status === filter.donorStatus)
  ));
  const mine = requests.filter((r) => r.hospitalId === session?.hospitalId);
  const totals = GROUPS.map((g) => [g, inventory.filter((i) => i.bloodGroup === g && daysLeft(i.expiry) >= 0).reduce((sum, i) => sum + Number(i.units), 0)]);
  const stats = [
    ['red', '🩸', totals.reduce((sum, [, n]) => sum + n, 0), 'Total Blood Units'],
    ['amber', '⚠️', inventory.filter((i) => i.units < 5 || daysLeft(i.expiry) <= 7).length, 'Low Stock / Expiring Soon'],
    ['blue', '📅', camps.filter((c) => daysLeft(c.date) >= 0).length, 'Scheduled Camps'],
    ['green', '👥', donors.length, 'Donors Monitored'],
  ];
  const tabs = [
    ['inventory', '🩸 Manage Blood Inventory'], ['camps', '📅 Donation Camps'], ['donors', '👥 Donor Status Management'],
    ['requests', `📩 Blood Requests (${mine.filter((r) => r.status === 'New').length})`], ['overview', '📊 Live Stock Overview'],
  ];

  return (
    <main>
      <section className="page-header">
        <h1>Hospital Portal</h1>
        <p>Secure portal for verified hospitals to manage blood donation camps, donors and blood requirements.</p>
      </section>

      {!session && (
        <section className="form-section">
          <div className="form-card">
            <h2>Hospital Verification</h2>
            <p className="section-description">Only verified hospitals can access the Jeevan Hospital Portal.</p>
            <form onSubmit={verify}>
              <div className="form-group">
                <label htmlFor="governmentId">Government Hospital ID</label>
                <input id="governmentId" name="governmentId" placeholder="e.g. HOSP-101 or PGI-CHD-102" required />
                <div className="demo-hint-box">💡 <strong>Demo IDs:</strong> {Object.keys(HOSPITALS).join(', ')}. These IDs are for this local demo only.</div>
              </div>
              <button className="form-btn">Verify Hospital</button>
              <p role="alert">{error}</p>
            </form>
          </div>
        </section>
      )}

      {session && (
        <section className="hospital-panel-section">
          <div className="hospital-header-card">
            <div className="hospital-header-info">
              <h2>{session.hospitalName} <span className="hospital-id-badge">ID: {session.hospitalId}</span></h2>
              <p>Authorized Blood Bank Center • Jeevan Hospital Network <span className="demo-disclaimer-pill">⚠️ Demo Verification Environment</span></p>
            </div>
            <div className="hospital-header-actions">
              <button className="btn-sm btn-outline-secondary" onClick={() => {
                if (!window.confirm('Reset inventory, camps and donor status?')) return;
                setInventory(INVENTORY); setCamps(CAMPS); setStatuses({}); setEditing(null);
              }}>🔄 Reset Demo Data</button>
              <button className="btn-sm btn-outline-danger" onClick={() => window.confirm('Exit this hospital session?') && setSession(null)}>🚪 Exit / Switch Hospital</button>
            </div>
          </div>

          <div className="hospital-stats-row">
            {stats.map(([color, icon, value, label]) => (
              <div className="hospital-stat-box" key={label}>
                <div className={`stat-box-icon stat-icon-${color}`}>{icon}</div>
                <div className="stat-box-data"><h3>{value}</h3><p>{label}</p></div>
              </div>
            ))}
          </div>

          <div className="hospital-nav-tabs">
            {tabs.map(([id, label]) => (
              <button key={id} className={`hospital-tab-link ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>{label}</button>
            ))}
          </div>

          <div className="hospital-tab-content active">
            {tab === 'inventory' && (
              <>
                <Card title={editing ? '✏️ Edit Blood Stock Batch' : '➕ Add Blood Stock Batch'} note="Add new verified blood units into hospital storage">
                  <form ref={formRef} key={editing?.id || 'new'} onSubmit={saveBatch}>
                    <div className="form-row">
                      <div className="form-group"><label>Blood Group<Pick name="bloodGroup" all="Select Blood Group" options={GROUPS} defaultValue={editing?.bloodGroup} required /></label></div>
                      <div className="form-group"><label>Component Type<Pick name="component" options={COMPONENTS} defaultValue={editing?.component} /></label></div>
                    </div>
                    <div className="form-row">
                      <div className="form-group"><label>Quantity (Units / Bags)<input name="units" type="number" min="1" max="500" defaultValue={editing?.units} required /></label></div>
                      <div className="form-group"><label>Expiry Date<input name="expiry" type="date" min={inDays(0)} defaultValue={editing?.expiry} required /></label></div>
                    </div>
                    <div className="form-group"><label>Storage Unit / Rack (Optional)<input name="location" defaultValue={editing?.location} /></label></div>
                    <button className="form-btn">{editing ? 'Update Blood Stock' : 'Save Blood Stock'}</button>
                    {editing && <button type="button" className="btn-sm btn-outline-secondary" onClick={() => setEditing(null)}>Cancel Edit</button>}
                  </form>
                </Card>
                <Card title="📦 Current Blood Stock Records" note="All active units logged under this hospital">
                  <div className="filter-row">
                    <Pick aria-label="Group" all="Filter: All Blood Groups" options={GROUPS} value={filter.group} onChange={set('group')} />
                    <Pick aria-label="Status" all="Filter: All Statuses" options={['In Stock', 'Low', 'Expired']} value={filter.status} onChange={set('status')} />
                  </div>
                  <Table heads={['Group', 'Component', 'Quantity', 'Expiry Date', 'Location', 'Status', 'Actions']}>
                    {stock.map((i) => (
                      <tr key={i.id}>
                        <td><span className="blood-chip">{i.bloodGroup}</span></td>
                        <td><strong>{i.component}</strong></td>
                        <td>{i.units} units</td>
                        <td>{i.expiry}</td>
                        <td>{i.location}</td>
                        <td><span className={`status-pill ${pill(i)[0]}`}>{pill(i)[1]}</span></td>
                        <td><div className="table-actions">
                          <button className="action-btn edit" onClick={() => { setEditing(i); formRef.current.scrollIntoView({ behavior: 'smooth' }); }}>✏️ Edit</button>
                          <button className="action-btn delete" onClick={() => setDoomed(i)}>🗑️ Delete</button>
                        </div></td>
                      </tr>
                    ))}
                  </Table>
                  <Empty show={!stock.length} text="No Blood Stock Records Found" />
                </Card>
              </>
            )}

            {tab === 'camps' && (
              <>
                <Card title="➕ Schedule a Blood Donation Camp" note="Publish an upcoming donation camp">
                  <form onSubmit={addCamp}>
                    <div className="form-row">
                      {CAMP_FIELDS.map(([name, label, type = 'text']) => (
                        <div className="form-group" key={name}><label>{label}<input name={name} type={type} min={type === 'date' ? inDays(0) : 5} required /></label></div>
                      ))}
                    </div>
                    <button className="form-btn">Schedule Donation Camp</button>
                  </form>
                </Card>
                <Card title="📅 Scheduled Blood Camps" note="Upcoming and ongoing donation drives">
                  <div className="camps-card-grid">
                    {camps.map((c) => (
                      <div className="camp-item-card" key={c.id}>
                        <div className="camp-header"><h4>{c.name}</h4><span className="status-pill scheduled">{daysLeft(c.date) < 0 ? 'Completed' : 'Scheduled'}</span></div>
                        <div className="camp-details-list">
                          <p>🏢 Organizer: <span>{c.organizer}</span></p>
                          <p>📅 Date: <span>{c.date}</span></p>
                          <p>⏰ Timing: <span>{c.timing}</span></p>
                          <p>📍 Venue: <span>{c.venue}</span></p>
                          <p>🎯 Target: <span>{c.target} Bags</span></p>
                        </div>
                        <button className="action-btn delete" onClick={() => window.confirm(`Cancel camp "${c.name}"?`) && setCamps(camps.filter((x) => x.id !== c.id))}>🗑️ Cancel / Delete Camp</button>
                      </div>
                    ))}
                  </div>
                  <Empty show={!camps.length} text="No Donation Camps Scheduled" />
                </Card>
              </>
            )}

            {tab === 'donors' && (
              <Card title="👥 Registered Donor Management" note="Monitor eligibility and record completed donations">
                <div className="filter-row">
                  <input className="filter-input" placeholder="🔍 Search donor by name or phone..." value={filter.search} onChange={set('search')} />
                  <Pick aria-label="Donor group" all="All Blood Groups" options={GROUPS} value={filter.donorGroup} onChange={set('donorGroup')} />
                  <Pick aria-label="Donor status" all="All Statuses" options={STATUSES} value={filter.donorStatus} onChange={set('donorStatus')} />
                </div>
                <Table heads={['Donor Name', 'Group', 'Contact / City', 'Last Donation', 'Current Status', 'Hospital Action']}>
                  {shownDonors.map((d) => (
                    <tr key={d.id}>
                      <td><strong>{d.name}</strong></td>
                      <td><span className="blood-chip">{d.group}</span></td>
                      <td>{d.phone || 'Not provided'}<br /><small>{d.city}</small></td>
                      <td>{d.lastDonation}</td>
                      <td><span className={`status-pill ${['eligible', 'resting', 'deferred'][STATUSES.indexOf(d.status)]}`}>{d.status}</span></td>
                      <td><div className="table-actions">
                        <button className="action-btn success" onClick={() => donated(d)}>🩸 Mark Donated Today</button>
                        <button className="action-btn edit" onClick={() => setDonor(d, { status: STATUSES[(STATUSES.indexOf(d.status) + 1) % 3] })}>🔄 Change Status</button>
                      </div></td>
                    </tr>
                  ))}
                </Table>
                <Empty show={!shownDonors.length} text="No Donors Found" />
              </Card>
            )}

            {tab === 'requests' && (
              <Card title="📩 Blood requests for this hospital" note="Requests sent from Find Blood in this browser">
                <div className="blood-requests-list">
                  {mine.map((r) => (
                    <article className="blood-request-card" key={r.id}>
                      <div className="blood-request-heading">
                        <h4>{r.donorGroup} request from {r.requesterName} for {r.donorName}</h4>
                        <span className="status-pill scheduled">{r.status}</span>
                      </div>
                      <div className="blood-request-details">
                        {[['Patient', r.patientName], ['Call requester', r.requesterPhone], ['Requester email', r.requesterEmail], ['Requester city', r.requesterCity], ['Contact donor', r.donorPhone || 'No phone saved'], ['Units needed', r.units], ['Needed by', r.neededBy], ['Details', r.details]]
                          .map(([label, value]) => value && <p key={label}><strong>{label}:</strong> {value}</p>)}
                      </div>
                      {NEXT[r.status] && <button className="action-btn success" onClick={() => setRequests(requests.map((x) => (x.id === r.id ? { ...x, status: NEXT[r.status] } : x)))}>Mark as {NEXT[r.status].toLowerCase()}</button>}
                    </article>
                  ))}
                </div>
                <Empty show={!mine.length} text="No blood requests yet" />
              </Card>
            )}

            {tab === 'overview' && (
              <Card title="📊 Stock Availability by Blood Group" note="Units tally for emergency readiness">
                <div className="blood-summary-grid">
                  {totals.map(([g, n]) => (
                    <div className={`blood-summary-card ${n < 5 ? 'critical-stock' : ''}`} key={g}>
                      <div className="blood-summary-group">{g}</div>
                      <div className="blood-summary-units">{n}</div>
                      <div className="blood-summary-label">{n < 5 ? '⚠️ Critical / Low Stock' : 'Units Available'}</div>
                    </div>
                  ))}
                </div>
                <div className="emergency-note" style={{ maxWidth: '100%', marginTop: 10 }}>
                  <p><strong>📌 System Architecture Notice:</strong> This front-end dashboard demonstrates how verified hospital personnel interact with blood inventory, camps, and donor records. Data is stored safely within your browser session (LocalStorage). In a production deployment, this interface would be connected to an authenticated REST/GraphQL hospital API with multi-factor verification.</p>
                </div>
              </Card>
            )}
          </div>
        </section>
      )}

      {doomed && (
        <Modal title={`Delete this ${doomed.bloodGroup} batch?`} onClose={() => setDoomed(null)}
          onConfirm={() => { setInventory(inventory.filter((x) => x.id !== doomed.id)); setDoomed(null); toast('Batch deleted'); }} />
      )}

      <section className="process-section">
        <h2>Hospital Portal</h2>
        <p className="section-description">Verified hospitals can use Jeevan to manage their blood-related activities.</p>
        <div className="process-steps">
          <div className="process-step"><div className="step-icon">🩸</div><h3>Manage Blood</h3><p>Manage blood requirements and emergency blood requests.</p></div>
          <div className="process-step"><div className="step-icon">👥</div><h3>Manage Donors</h3><p>View registered donors and update their donation status.</p></div>
          <div className="process-step"><div className="step-icon">📅</div><h3>Manage Camps</h3><p>Create blood donation camps and publish upcoming events for users.</p></div>
        </div>
      </section>
    </main>
  );
}
