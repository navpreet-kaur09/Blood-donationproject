import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [msg, setMsg] = useState({ text: '', type: '' });
  useEffect(() => {
    document.body.classList.add('jv-page');
    return () => document.body.classList.remove('jv-page');
  }, []);
  const fail = (text) => setMsg({ text, type: 'error' });

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const id = data.get('loginEmail').trim().toLowerCase();
    try {
      const users = JSON.parse(localStorage.getItem('jeevanUsers')) || [];
      const user = users.find((u) => (u.email?.toLowerCase() === id || u.phone === id) && u.password === data.get('loginPassword'));
      if (!user) return fail('No registered user found or incorrect credentials.');
      const current = { ...user };
      delete current.password;
      localStorage.setItem('jeevanCurrentUser', JSON.stringify(current));
      setMsg({ text: 'Login successful!', type: 'success' });
      setTimeout(() => window.location.assign('/'), 800);
    } catch {
      fail('Could not access account data in this browser.');
    }
  }

  return (
<div className="au-wrap">

    
    <aside className="au-side">
        <div className="au-brand">Jeevan</div>

        <div>
            <h1>Welcome back. Someone may need you.</h1>
            <p>Log in to manage your donor profile, search for blood, and respond when it matters.</p>
            <ul className="au-points">
                <li>Find blood by group and location</li>
                <li>Keep your donor details up to date</li>
                <li>Connect with blood banks</li>
            </ul>
        </div>

        <span></span>
    </aside>

    
    <main className="au-main">
        <div className="au-form-box">

            <Link to="/"><img src="/logo1.png" alt="Jeevan" className="au-logo" /></Link>

            <h2>Log in</h2>
            <p className="au-sub">Enter your details to continue.</p>

            <form id="loginForm" onSubmit={submit}>

                <div className="fld">
                    <label htmlFor="loginEmail">Email or phone</label>
                    <input type="text" id="loginEmail" name="loginEmail" placeholder="Enter your email or phone" autoComplete="username" required />
                </div>

                <div className="fld">
                    <label htmlFor="loginPassword">Password</label>
                    <input type="password" id="loginPassword" name="loginPassword" placeholder="Enter your password" autoComplete="current-password" required />
                </div>

                <a href="#" className="au-forgot">Forgot password?</a>

                <p className={`au-msg ${msg.type}`} role="status">{msg.text}</p>

                <button type="submit" className="jv-btn">Login</button>

            </form>

            <p className="au-foot">
                Don't have an account?
                <Link to="/signup">Sign up</Link>
            </p>

        </div>
    </main>

</div>

  );
}
