import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navItems, WHATSAPP_URL } from '../data/navigation';
import '../styles/navbar.css';

const HELPLINE = {
  badge: '24/7 Clinical & Security Dispatch',
  highlight: 'Verified Doctors, Nurses & Guards',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  email: 'contact@shafisos.com',
  emailHref: 'mailto:contact@shafisos.com',
  region: 'Gujarat · pan-India onboarding'
};

const ROUTE_ICONS = {
  '/': (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
    </svg>
  ),
  '/services': (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  '/about': (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  ),
  '/contact': (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  )
};

const FALLBACK_ICON = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export default function Navbar() {
  const headerRef = useRef(null);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    let frameId = null;
    let lastScrolled = false;

    const updateScroll = () => {
      frameId = null;
      const y = window.scrollY;
      const nextScrolled = y > 26;

      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;

      if (headerRef.current) {
        headerRef.current.style.setProperty('--scroll-progress', progress.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!moreOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen]);

  const closeAll = () => setMoreOpen(false);

  const hasOverflow = navItems.length > 4;
  const primaryMobileItems = hasOverflow ? navItems.slice(0, 4) : navItems;
  const overflowMobileItems = hasOverflow ? navItems.slice(4) : [];

  return (
    <>
      <div className="sos-topbar" role="region" aria-label="Emergency helpline bar">
        <div className="sos-topbar__inner">
          <div className="sos-topbar__left">
            <span className="sos-topbar__pill">
              <span className="sos-live-dot" aria-hidden="true" />
              {HELPLINE.badge}
            </span>
            <span className="sos-topbar__sep" aria-hidden="true">|</span>
            <span className="sos-topbar__note">{HELPLINE.highlight}</span>
          </div>

          <div className="sos-topbar__right">
            <a href={HELPLINE.phoneHref} className="sos-topbar__link">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
              <span>{HELPLINE.phoneDisplay}</span>
            </a>

            <a href={HELPLINE.emailHref} className="sos-topbar__link sos-topbar__email">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
              <span>{HELPLINE.email}</span>
            </a>

            <span className="sos-topbar__region">{HELPLINE.region}</span>
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={`sos-header ${scrolled ? 'sos-header--scrolled' : ''}`}
      >
        <div className="sos-header__inner">
          <Link to="/" className="sos-logo" onClick={closeAll}>
            <span className="sos-logo__frame">
              {!logoError ? (
                <img
                  src="/logo/shafilogo.png"
                  alt="Shafi SOS"
                  loading="eager"
                  decoding="async"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="sos-logo__fallback">SOS</span>
              )}
            </span>

            <span className="sos-logo__meta">
              <span className="sos-logo__title">
                Shafi<span>SOS</span>
              </span>
              <span className="sos-logo__tag">
                <span className="sos-live-dot" aria-hidden="true" />
                Instant &amp; Shift Grid
              </span>
            </span>
          </Link>

          <nav className="sos-nav sos-nav--desktop" aria-label="Primary navigation">
            <div className="sos-nav__links">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `sos-nav__item ${isActive ? 'sos-nav__item--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sos-nav__cta sos-nav__cta--desktop"
          >
            Partner With Us
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sos-mobile-cta"
          >
            Partner
          </a>
        </div>

        <div className="sos-scroll-track" aria-hidden="true">
          <div className="sos-scroll-bar" />
        </div>
      </header>

      {/* Mobile Full-Width White Bottom Navigation */}
      <nav className="sos-bottom-nav" aria-label="Mobile bottom navigation">
        {primaryMobileItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={closeAll}
            className={({ isActive }) =>
              `sos-bottom-nav__item ${isActive ? 'is-active' : ''}`
            }
          >
            <span className="sos-bottom-nav__icon" aria-hidden="true">
              {ROUTE_ICONS[item.to] || FALLBACK_ICON}
            </span>
            <span className="sos-bottom-nav__label">{item.label}</span>
          </NavLink>
        ))}

        {hasOverflow ? (
          <button
            type="button"
            className={`sos-bottom-nav__item ${moreOpen ? 'is-active' : ''}`}
            aria-expanded={moreOpen}
            aria-controls="sos-more-sheet"
            onClick={() => setMoreOpen((prev) => !prev)}
          >
            <span className="sos-bottom-nav__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="5" cy="12" r="1.6" fill="currentColor" />
                <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                <circle cx="19" cy="12" r="1.6" fill="currentColor" />
              </svg>
            </span>
            <span className="sos-bottom-nav__label">More</span>
          </button>
        ) : (
          <a
            href={HELPLINE.phoneHref}
            className="sos-bottom-nav__item sos-bottom-nav__item--call"
          >
            <span className="sos-bottom-nav__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </span>
            <span className="sos-bottom-nav__label">SOS Call</span>
          </a>
        )}
      </nav>

      {moreOpen && (
        <>
          <div className="sos-sheet-backdrop" onClick={closeAll} aria-hidden="true" />
          <div
            id="sos-more-sheet"
            className="sos-sheet"
            role="dialog"
            aria-label="More navigation options"
          >
            <div className="sos-sheet__handle" aria-hidden="true" />
            <div className="sos-sheet__links">
              {overflowMobileItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeAll}
                  className={({ isActive }) =>
                    `sos-sheet__link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="sos-sheet__actions">
              <a href={HELPLINE.phoneHref} className="sos-sheet__btn sos-sheet__btn--ghost">
                Call 24/7 Dispatch
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sos-sheet__btn sos-sheet__btn--primary"
                onClick={closeAll}
              >
                Partner With Us
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}