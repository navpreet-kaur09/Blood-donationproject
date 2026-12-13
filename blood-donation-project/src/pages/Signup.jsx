import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signup() {
  const [msg, setMsg] = useState({ text: '', type: '' });
  useEffect(() => {
    document.body.classList.add('jv-page');
    return () => document.body.classList.remove('jv-page');
  }, []);
  const fail = (text) => setMsg({ text, type: 'error' });

  function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const { role, signupBloodGroup: bloodGroup, signupGender: gender, signupPassword: password } = d;
    const name = d.signupName.trim();
    const email = d.signupEmail.trim().toLowerCase();
    const phone = d.signupPhone.trim();
    const city = d.signupCity.trim();
    const age = d.signupAge === '' ? null : Number(d.signupAge);
    if (role === 'donor' && (age === null || age < 18 || age > 65)) return fail('Donors must be between 18 and 65 years old.');
    if (password !== d.confirmPassword) return fail('Passwords do not match.');
    try {
      const users = JSON.parse(localStorage.getItem('jeevanUsers')) || [];
      if (users.some((u) => u.email?.toLowerCase() === email)) return fail('An account with this email already exists.');
      users.push({ role, name, email, phone, city, bloodGroup, age, gender, password });
      localStorage.setItem('jeevanUsers', JSON.stringify(users));
      if (role === 'donor') {
        const donors = JSON.parse(localStorage.getItem('jeevanDonors')) || [];
        donors.push({ id: `donor_${Date.now()}`, name, email, phone, city, group: bloodGroup, age, gender, available: true });
        localStorage.setItem('jeevanDonors', JSON.stringify(donors));
      }
      setMsg({ text: 'Account created successfully. You can now log in.', type: 'success' });
      setTimeout(() => window.location.assign('/login'), 800);
    } catch {
      fail('Could not save your account in this browser.');
    }
  }

  return (
<div className="au-wrap">

    
    <aside className="au-side">
        <div className="au-brand">Jeevan</div>

        <div>
            <h1>Join people who show up when it matters.</h1>
            <p>Create a free account to donate blood or find it fast when someone needs it.</p>
            <ul className="au-points">
                <li>Match by blood group and location</li>
                <li>Reach donors and blood banks directly</li>
                <li>Help in emergencies</li>
            </ul>
        </div>

        <span></span>
    </aside>

    
    <main className="au-main">
        <div className="au-form-box">

            <Link to="/"><img src="/logo1.png" alt="Jeevan" className="au-logo" /></Link>

            <h2>Create your account</h2>
            <p className="au-sub">It only takes a minute.</p>

            <form id="signupForm" onSubmit={submit}>

                <p className="au-role-label">I want to</p>

                <div className="au-roles">
                    <div className="au-role">
                        <input type="radio" name="role" id="role-donor" value="donor" defaultChecked />
                        <label htmlFor="role-donor">🩸 Donate blood</label>
                    </div>

                    <div className="au-role">
                        <input type="radio" name="role" id="role-recipient" value="recipient" />
                        <label htmlFor="role-recipient">🔍 Find blood</label>
                    </div>
                </div>

                <div className="fld">
                    <label htmlFor="signupName">Full name</label>
                    <input type="text" id="signupName" name="signupName" placeholder="Enter your full name" autoComplete="name" required />
                </div>

                <div className="fld">
                    <label htmlFor="signupEmail">Email</label>
                    <input type="email" id="signupEmail" name="signupEmail" placeholder="your@email.com" autoComplete="email" required />
                </div>

                <div className="fld-row">
                    <div className="fld">
                        <label htmlFor="signupPhone">Phone number</label>
                        <input type="tel" id="signupPhone" name="signupPhone" placeholder="Your phone number" autoComplete="tel" required />
                    </div>

                    <div className="fld">
                        <label htmlFor="signupCity">City</label>
                        <input type="text" id="signupCity" name="signupCity" placeholder="Enter your city" required />
                    </div>
                </div>

                <div className="fld-row">
                    <div className="fld">
                        <label htmlFor="signupAge">Age</label>
                        <input type="number" id="signupAge" name="signupAge" min="1" max="120" placeholder="Your age" inputMode="numeric" />
                    </div>
                    <div className="fld">
                        <label htmlFor="signupBloodGroup">Blood group</label>
                        <select id="signupBloodGroup" name="signupBloodGroup" required>
                            <option value="">Select</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                        </select>
                    </div>
                </div>

                <div className="fld">
                    <label htmlFor="signupGender">Gender (optional)</label>
                    <select id="signupGender" name="signupGender">
                        <option value="">Prefer not to say</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="fld-row">
                    <div className="fld">
                        <label htmlFor="signupPassword">Password</label>
                        <input type="password" id="signupPassword" name="signupPassword" placeholder="Create a password" autoComplete="new-password" required />
                    </div>

                    <div className="fld">
                        <label htmlFor="confirmPassword">Confirm password</label>
                        <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Repeat password" autoComplete="new-password" required />
                    </div>
                </div>

                <p className={`au-msg ${msg.type}`} role="status">{msg.text}</p>

                <button type="submit" className="jv-btn">Create account</button>

            </form>

            <p className="au-foot">
                Already have an account?
                <Link to="/login">Login</Link>
            </p>

        </div>
    </main>

</div>

  );
}
