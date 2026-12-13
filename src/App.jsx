import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { DonorProvider } from './context/DonorContext.jsx';
import { ToastProvider } from './components/Toast.jsx';
import Home from './pages/Home.jsx';

const FindBlood = lazy(() => import('./pages/FindBlood.jsx'));
const Donate = lazy(() => import('./pages/Donate.jsx'));
const Hospital = lazy(() => import('./pages/Hospital.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Signup = lazy(() => import('./pages/Signup.jsx'));

function Frame({ children }) {
  const { pathname } = useLocation();
  return ['/login', '/signup'].includes(pathname) ? null : children;
}

export default function App() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <BrowserRouter>
      <ToastProvider>
      <DonorProvider>
        <Frame>
        <header className="navbar">
          <div className="logo"><a href="/"><img src="/logo1.png" alt="Jeevan" className="logo-img" /></a></div>
          <button id="menuBtn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>☰</button>
          <nav id="navbar" className={open ? 'show' : ''}>
            <NavLink to="/" onClick={close}>Home</NavLink>
            <NavLink to="/find" onClick={close}>Find Blood</NavLink>
            <NavLink to="/donate" onClick={close}>Donate Blood</NavLink>
            <NavLink to="/hospital" onClick={close}>Hospital Dashboard</NavLink>
            <NavLink to="/about" onClick={close}>About</NavLink>
          </nav>
          <NavLink to="/login" className="nav-login-btn">Login</NavLink>
        </header>
        </Frame>
        <Suspense fallback={<p>Loading page…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index.html" element={<Home />} />
            <Route path="/find/:group?" element={<FindBlood />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/hospital" element={<Hospital />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<p>Page not found.</p>} />
          </Routes>
        </Suspense>
        <Frame><footer>&copy; 2026 Jeevan. Every Drop Counts.</footer></Frame>
      </DonorProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
