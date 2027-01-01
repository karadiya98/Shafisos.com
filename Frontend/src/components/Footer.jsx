import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HOSPITAL_PORTAL_URL, WHATSAPP_URL } from '../data/navigation';

const PORTFOLIO_URL = 'https://haidarali-portfolio.onrender.com/';

const CONTACT_INFO = {
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  email: 'contact@shafisos.com',
  emailHref: 'mailto:contact@shafisos.com',
  location: 'Gujarat, India'
};

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/shafisos',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/shafisos',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  },
  {
    name: 'X',
    href: 'https://x.com/shafisos',
    icon: (
      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
        <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.8L18.9 2zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20z" />
      </svg>
    )
  },
  {
    name: 'WhatsApp',
    href: WHATSAPP_URL,
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@shafisos',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    )
  }
];

const footerStyles = `
  .sos-footer {
    --teal: #3496a0;
    --mint: #56c9a5;
    --ink: #eef7f6;
    --muted: #9bb8be;
    --surface: rgba(16, 40, 48, 0.78);
    --line: rgba(112, 206, 186, 0.16);
    --grad: linear-gradient(135deg, #1f6f78 0%, #4db393 100%);
    position: relative;
    background:
      radial-gradient(circle at 12% 0%, rgba(77, 179, 147, 0.14), transparent 42%),
      radial-gradient(circle at 88% 18%, rgba(31, 111, 120, 0.24), transparent 45%),
      linear-gradient(180deg, #0b1e24 0%, #071317 100%);
    color: var(--ink);
    padding: 60px 0 30px;
    overflow: hidden;
    border-top: 1px solid rgba(112, 206, 186, 0.14);
  }

  .sos-footer .wrap {
    width: min(1240px, 94%);
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }

  .sos-footer__banner {
    background: linear-gradient(135deg, rgba(20, 50, 59, 0.9), rgba(12, 31, 38, 0.92));
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 24px 28px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);
    margin-bottom: 44px;
    backdrop-filter: blur(12px);
  }

  .sos-footer__banner strong {
    display: block;
    font-size: 1.08rem;
    letter-spacing: -0.02em;
    color: #ffffff;
  }

  .sos-footer__banner span {
    font-size: 0.9rem;
    color: var(--muted);
  }

  .sos-footer__cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 20px;
    border-radius: 12px;
    background: var(--grad);
    color: #ffffff;
    font-weight: 700;
    font-size: 0.9rem;
    text-decoration: none;
    box-shadow: 0 10px 24px rgba(31, 111, 120, 0.35);
    transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
  }

  .sos-footer__cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(77, 179, 147, 0.32);
    filter: brightness(1.06);
  }

  .sos-footer__grid {
    display: grid;
    grid-template-columns: 1.5fr 0.85fr 0.95fr 1.2fr;
    gap: 34px;
    padding-bottom: 40px;
  }

  .sos-footer__brand {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    color: #ffffff;
    font-weight: 800;
    font-size: 1.3rem;
    letter-spacing: -0.025em;
  }

  .sos-footer__logo-frame {
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }

  .sos-footer__logo-frame img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.35));
  }

  .sos-footer__logo-fallback {
    font-size: 0.85rem;
    font-weight: 800;
    color: var(--mint);
  }

  .sos-footer__brand span {
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-footer__desc {
    margin-top: 14px;
    color: var(--muted);
    font-size: 0.9rem;
    line-height: 1.65;
    max-width: 340px;
  }

  .sos-footer__socials {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 20px;
  }

  .sos-footer__social {
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--mint);
    display: grid;
    place-items: center;
    text-decoration: none;
    transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .sos-footer__social:hover {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
    transform: translateY(-3px);
    box-shadow: 0 10px 22px rgba(31, 111, 120, 0.36);
  }

  .sos-footer h4 {
    font-size: 0.8rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: var(--mint);
    margin-bottom: 14px;
  }

  .sos-footer__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
  }

  .sos-footer__list a,
  .sos-footer__list span {
    color: var(--muted);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: color 0.2s ease, transform 0.2s ease;
  }

  .sos-footer__list a:hover {
    color: #ffffff;
    transform: translateX(4px);
  }

  .sos-footer__contact-item {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    padding: 11px 13px;
    border-radius: 13px;
    background: var(--surface);
    border: 1px solid var(--line);
    text-decoration: none;
    color: #ffffff;
    transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  }

  .sos-footer__contact-item:hover {
    background: rgba(23, 56, 67, 0.95);
    border-color: rgba(86, 201, 165, 0.45);
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.26);
  }

  .sos-footer__contact-icon {
    color: var(--mint);
    margin-top: 2px;
    flex-shrink: 0;
  }

  .sos-footer__contact-item small {
    display: block;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--muted);
  }

  .sos-footer__contact-item strong {
    display: block;
    font-size: 0.88rem;
    font-weight: 600;
    word-break: break-word;
  }

  .sos-footer__bottom {
    border-top: 1px solid var(--line);
    padding-top: 22px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 14px 20px;
    font-size: 0.86rem;
    color: var(--muted);
  }

  .sos-footer__right {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .sos-footer__domain {
    font-weight: 600;
    color: var(--mint);
  }

  .sos-footer__credit {
    text-decoration: none;
    font-weight: 700;
    color: #ffffff;
    background: var(--surface);
    border: 1px solid var(--line);
    padding: 6px 14px;
    border-radius: 999px;
    transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  }

  .sos-footer__credit:hover {
    color: var(--mint);
    border-color: rgba(86, 201, 165, 0.5);
    transform: translateY(-1px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  }

  @media (max-width: 1024px) {
    .sos-footer__grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 600px) {
    .sos-footer__grid {
      grid-template-columns: 1fr;
      gap: 26px;
    }
    .sos-footer__banner {
      padding: 18px;
    }
  }
`;

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="sos-footer">
      <style>{footerStyles}</style>
      <div className="wrap">
        <div className="sos-footer__banner">
          <div>
            <strong>Need urgent clinical, nursing, caretaker, or security coverage?</strong>
            <span>Direct coordination with our founding team for hospitals and onboarding.</span>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sos-footer__cta"
          >
            Connect on WhatsApp
          </a>
        </div>

        <div className="sos-footer__grid">
          <div>
            <Link to="/" className="sos-footer__brand">
              <span className="sos-footer__logo-frame">
                {!logoError ? (
                  <img
                    src="/logo/shafilogo.png"
                    alt="Shafi SOS Logo"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <span className="sos-footer__logo-fallback">SOS</span>
                )}
              </span>
              <div>
                Shafi<span>SOS</span>
              </div>
            </Link>
            <p className="sos-footer__desc">
              Structured emergency healthcare and security staffing connecting hospitals with verified Medical Officers, nurses, caretakers, and guards.
            </p>
            <div className="sos-footer__socials">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="sos-footer__social"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className="sos-footer__list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/team">Founding Team</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href={HOSPITAL_PORTAL_URL} target="_blank" rel="noopener">Hospital Portal</a></li>
            </ul>
          </div>

          <div>
            <h4>Coverage</h4>
            <ul className="sos-footer__list">
              <li><span>Medical Officers</span></li>
              <li><span>ICU &amp; Ward Nurses</span></li>
              <li><span>Patient Caretakers</span></li>
              <li><span>Security Staff</span></li>
            </ul>
          </div>

          <div>
            <h4>Direct Contact</h4>
            <div className="sos-footer__list">
              <a href={CONTACT_INFO.phoneHref} className="sos-footer__contact-item">
                <span className="sos-footer__contact-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </span>
                <div>
                  <small>Phone</small>
                  <strong>{CONTACT_INFO.phoneDisplay}</strong>
                </div>
              </a>

              <a href={CONTACT_INFO.emailHref} className="sos-footer__contact-item">
                <span className="sos-footer__contact-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
                <div>
                  <small>Email</small>
                  <strong>{CONTACT_INFO.email}</strong>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="sos-footer__bottom">
          <span>© {new Date().getFullYear()} Shafi SOS. All rights reserved.</span>
          <div className="sos-footer__right">
            <span className="sos-footer__domain">{CONTACT_INFO.location} · shafisos.com</span>
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sos-footer__credit"
            >
              Powered by haiderali
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}