import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import HowItWorksPage from './pages/HowItWorksPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';

function NotFoundPage() {
  return (
    <section
      className="wrap"
      style={{ padding: '96px 24px', textAlign: 'center', minHeight: '50vh' }}
    >
      <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '12px' }}>
        Page Not Found
      </h1>
      <p style={{ color: 'var(--ink-secondary)', maxWidth: '52ch', margin: '0 auto 24px' }}>
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="sos-btn sos-btn--primary"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '12px 24px',
          borderRadius: '999px',
          background: 'var(--brand-gradient)',
          color: '#ffffff',
          fontWeight: 600,
          textDecoration: 'none'
        }}
      >
        Back to Home
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}