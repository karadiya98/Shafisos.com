import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navItems, WHATSAPP_URL } from '../data/navigation';
import '../styles/navbar.css';

export default function Navbar() {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    let frameId = null;

    const updateScroll = () => {
      frameId = null;
      const y = window.scrollY;
      setScrolled(y > 26);

      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;

      if (headerRef.current) {
        headerRef.current.style.setProperty('--scroll-progress', progress.toFixed(4));
        headerRef.current.style.setProperty('--nav-offset', `${headerRef.current.offsetHeight}px`);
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
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={`sos-header ${scrolled ? 'sos-header--scrolled' : ''}`}
      >
        <div className="sos-header__inner">
          <Link to="/" className="sos-logo" onClick={closeMenu}>
            <span className="sos-logo__frame">
              {!logoError ? (
                <img
                  src="/logo/shafilogo.png"
                  alt="Shafi SOS"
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
                Care &amp; Security Grid
              </span>
            </span>
          </Link>

          <nav className={`sos-nav ${open ? 'sos-nav--open' : ''}`} aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `sos-nav__item ${isActive ? 'sos-nav__item--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="sos-nav__cta"
              onClick={closeMenu}
            >
              Partner With Us
            </a>
          </nav>

          <button
            type="button"
            className="sos-burger"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {open && (
        <div
          className="sos-nav-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}