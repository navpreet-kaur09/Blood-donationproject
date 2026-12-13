import CityInput from '../components/CityInput.jsx';
import { useToast } from '../components/Toast.jsx';
import { useState } from 'react';
import { useDonors } from '../context/DonorContext.jsx';
import { GROUPS, validateDonor } from '../validate.js';
import { Eligibility, WhyDonate } from './Static.jsx';

const EMPTY = { name: '', age: '', email: '', phone: '', group: '', city: '' };
const HINTS = { name: 'Enter your name', age: 'Your age', email: 'your@email.com', phone: 'Enter phone number', city: 'Your city' };
const FIELDS = [['name', 'Full Name', 'text'], ['age', 'Age', 'number'], ['email', 'Email', 'email'], ['phone', 'Phone Number', 'tel'], ['city', 'City', 'text']];

export default function Donate() {
  const { addDonor } = useDonors();
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const field = (key) => {
    const [, label, type] = FIELDS.find((f) => f[0] === key);
    return (
      <div className="form-group">
        <label htmlFor={key}>{label}</label>
        <input id={key} name={key} type={type} placeholder={HINTS[key]} value={form[key]} onChange={change} />
      </div>
    );
  };

  function submit(e) {
    e.preventDefault();
    const error = validateDonor(form);
    if (error) return setMessage(error);
    addDonor(form);
    toast('Donor registered');
    setMessage(`Thank you, ${form.name}! You are registered.`);
    setForm(EMPTY);
  }

  return (
    <main>
      <section className="page-header">
        <h1>Become a Donor</h1>
        <p>Your blood can give someone a second chance at life. Register as a donor today.</p>
      </section>
      <Eligibility />
      <section className="form-section">
        <form className="form-card" onSubmit={submit} noValidate>
          <h2>Donor Registration</h2>
          <div className="form-row">{field('name')}{field('age')}</div>
          {field('email')}
          <div className="form-row">
            {field('phone')}
            <div className="form-group">
              <label htmlFor="group">Blood Group</label>
              <select id="group" name="group" value={form.group} onChange={change}>
                <option value="">Select Blood Group</option>
                {GROUPS.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <CityInput value={form.city} onChange={change} />
          <button className="form-btn">Register as Donor</button>
          <p role="status">{message}</p>
        </form>
      </section>
      <WhyDonate />
    </main>
  );
}
