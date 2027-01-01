import { useState } from 'react';
import { Link } from 'react-router-dom';
<<<<<<< HEAD
import { ADMIN_PORTAL_URL, WHATSAPP_URL } from '../data/navigation';
=======
import PageHero from '../components/PageHero';
import { ADMIN_PORTAL_URL, HOSPITAL_PORTAL_URL, WHATSAPP_URL } from '../data/navigation';
>>>>>>> b97d2eb56154d51e60bd757145e6f0231ebe5189

// Apna logo path yahan set karein (e.g. '/logo.png' ya import logo from '../assets/logo.png')
const LOGO_SRC = '/logo/shafilogo.png';

const SHAFISOS_EMAIL = 'contact@shafisos.com';
const SHAFISOS_PHONE = '+91 98765 43210';
<<<<<<< HEAD
const HOSPITAL_PORTAL_URL = 'https://hospital.shafisos.com';
=======
>>>>>>> b97d2eb56154d51e60bd757145e6f0231ebe5189
const MOBILE_APP_URL = 'https://shafisos.com/app';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@shafisos',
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
    handle: 'Shafi SOS',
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
    handle: '@shafisos',
    href: 'https://x.com/shafisos',
    icon: (
      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
        <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.8L18.9 2zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20z" />
      </svg>
    )
  },
  {
    name: 'WhatsApp',
    handle: 'Direct Desk',
    href: WHATSAPP_URL,
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    handle: 'Shafi SOS',
    href: 'https://youtube.com/@shafisos',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    )
  }
];

const contactStyles = `
  .sos-contact {
    --teal: #1f6f78;
    --mint: #4db393;
    --ink: #0f2930;
    --muted: #4b6770;
    --soft: #f4f9f8;
    --line: rgba(31, 111, 120, 0.15);
    --grad: linear-gradient(135deg, #1f6f78 0%, #4db393 100%);
    background: #ffffff;
    color: var(--ink);
  }

  .sos-contact .wrap {
    width: min(1220px, 92%);
    margin: 0 auto;
  }

  /* --- DARK HERO (MATCHING HOME, ABOUT, HIW & TEAM) --- */
  .sos-contact-hero {
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(circle at 18% 20%, rgba(31, 111, 120, 0.34) 0%, transparent 45%),
      radial-gradient(circle at 82% 75%, rgba(77, 179, 147, 0.16) 0%, transparent 42%),
      #061316;
    color: #ffffff;
    padding: 88px 0 96px;
    border-bottom: 1px solid rgba(77, 179, 147, 0.18);
  }

  .sos-contact-hero__watermark {
    position: absolute;
    right: 6%;
    top: 50%;
    transform: translateY(-50%);
    width: min(340px, 40vw);
    max-height: 78%;
    object-fit: contain;
    opacity: 0.18;
    filter: drop-shadow(0 0 28px rgba(77, 179, 147, 0.25)) saturate(0.65) contrast(1.1);
    mix-blend-mode: screen;
    -webkit-mask-image: radial-gradient(circle at center, #000 55%, transparent 100%);
    mask-image: radial-gradient(circle at center, #000 55%, transparent 100%);
    pointer-events: none;
    user-select: none;
  }

  .sos-contact-hero__inner {
    position: relative;
    z-index: 2;
    max-width: 780px;
  }

  .sos-contact-hero__pills {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-bottom: 22px;
  }

  .sos-contact-hero__pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    border: 1px solid rgba(77, 179, 147, 0.35);
    background: rgba(31, 111, 120, 0.22);
    color: #b7efe0;
  }

  .sos-contact-hero__pill-logo {
    width: 18px;
    height: 18px;
    object-fit: contain;
    border-radius: 4px;
  }

  .sos-contact-hero__pill--solid {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
  }

  .sos-contact-hero h1 {
    font-size: clamp(2.15rem, 4.6vw, 3.6rem);
    line-height: 1.08;
    letter-spacing: -0.03em;
    font-weight: 800;
    margin: 0 0 18px;
    color: #ffffff;
  }

  .sos-contact-hero h1 span {
    color: var(--mint);
  }

  .sos-contact-hero p {
    font-size: clamp(1rem, 1.4vw, 1.12rem);
    line-height: 1.6;
    color: rgba(232, 246, 244, 0.78);
    max-width: 640px;
    margin: 0;
  }

  .sos-contact-hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .sos-hero-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 24px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.92rem;
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .sos-hero-btn--primary {
    background: var(--grad);
    color: #ffffff;
    box-shadow: 0 10px 24px rgba(77, 179, 147, 0.24);
  }

  .sos-hero-btn--primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(77, 179, 147, 0.34);
  }

  .sos-hero-btn--ghost {
    background: rgba(255, 255, 255, 0.06);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .sos-hero-btn--ghost:hover {
    border-color: var(--mint);
    color: #b7efe0;
    transform: translateY(-2px);
  }

  /* --- SECTIONS --- */
  .sos-contact__sec {
    padding: clamp(52px, 6vw, 88px) 0;
  }

  .sos-contact__sec--soft {
    background: var(--soft);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .sos-join-grid {
    display: grid;
    grid-template-columns: 1.25fr 0.85fr;
    gap: clamp(24px, 3.2vw, 38px);
    align-items: start;
  }

  .sos-form-card {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 26px;
    padding: clamp(22px, 3vw, 34px);
    box-shadow: 0 16px 40px rgba(15, 41, 48, 0.06);
  }

  .sos-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 13px;
    border-radius: 999px;
    background: var(--soft);
    border: 1px solid var(--line);
    color: var(--teal);
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    margin-bottom: 12px;
  }

  .sos-form-card h2 {
    font-size: clamp(1.55rem, 2.8vw, 2.15rem);
    letter-spacing: -0.025em;
    margin-bottom: 8px;
  }

  .sos-form-card__sub {
    color: var(--muted);
    font-size: 0.95rem;
    margin-bottom: 22px;
  }

  .sos-role-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 20px;
  }

  .sos-role-pill {
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: var(--soft);
    color: var(--muted);
    font-size: 0.83rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .sos-role-pill--active {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
    box-shadow: 0 8px 18px rgba(31, 111, 120, 0.22);
  }

  .sos-form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .sos-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .sos-field--full {
    grid-column: 1 / -1;
  }

  .sos-field label {
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--ink);
  }

  .sos-field input,
  .sos-field textarea {
    width: 100%;
    padding: 12px 14px;
    border-radius: 13px;
    border: 1px solid var(--line);
    background: #fcfefe;
    color: var(--ink);
    font-size: 0.93rem;
    font-family: inherit;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  }

  .sos-field input:focus,
  .sos-field textarea:focus {
    background: #ffffff;
    border-color: var(--teal);
    box-shadow: 0 0 0 4px rgba(31, 111, 120, 0.1);
  }

  .sos-form-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 20px;
  }

  .sos-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 22px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.92rem;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .sos-btn--primary {
    background: var(--grad);
    color: #ffffff;
    box-shadow: 0 10px 22px rgba(31, 111, 120, 0.22);
  }

  .sos-btn--primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(31, 111, 120, 0.3);
  }

  .sos-btn--outline {
    background: #ffffff;
    color: var(--ink);
    border-color: var(--line);
  }

  .sos-btn--outline:hover {
    border-color: var(--teal);
    color: var(--teal);
    background: var(--soft);
    transform: translateY(-2px);
  }

  .sos-status-banner {
    margin-top: 16px;
    padding: 14px 16px;
    border-radius: 14px;
    background: #eaf7f3;
    border: 1px solid rgba(31, 111, 120, 0.28);
    color: var(--ink);
    font-size: 0.89rem;
    font-weight: 600;
  }

  .sos-side-stack {
    display: grid;
    gap: 18px;
  }

  .sos-side-card {
    background: var(--soft);
    border: 1px solid var(--line);
    border-radius: 22px;
    padding: 24px;
    box-shadow: 0 10px 26px rgba(15, 41, 48, 0.04);
  }

  .sos-side-card h3 {
    font-size: 1.15rem;
    margin-bottom: 6px;
  }

  .sos-side-card p {
    color: var(--muted);
    font-size: 0.9rem;
    margin-bottom: 16px;
  }

  .sos-contact-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 12px 14px;
    margin-bottom: 10px;
  }

  .sos-contact-box small {
    display: block;
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--teal);
  }

  .sos-contact-box a {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--ink);
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .sos-copy-btn {
    padding: 6px 11px;
    border-radius: 9px;
    border: 1px solid var(--line);
    background: var(--soft);
    color: var(--teal);
    font-size: 0.76rem;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
  }

  .sos-copy-btn:hover {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
  }

  .sos-social-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .sos-social-tile {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px;
    border-radius: 14px;
    background: #ffffff;
    border: 1px solid var(--line);
    text-decoration: none;
    color: var(--ink);
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .sos-social-tile:hover {
    transform: translateY(-2px);
    border-color: var(--mint);
    box-shadow: 0 10px 22px rgba(31, 111, 120, 0.1);
  }

  .sos-social-tile__icon {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: var(--soft);
    color: var(--teal);
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }

  .sos-social-tile strong {
    display: block;
    font-size: 0.86rem;
  }

  .sos-social-tile small {
    display: block;
    font-size: 0.74rem;
    color: var(--muted);
  }

  .sos-access-head {
    max-width: 660px;
    margin-bottom: 30px;
  }

  .sos-access-head h2 {
    font-size: clamp(1.55rem, 2.8vw, 2.15rem);
    letter-spacing: -0.025em;
    margin-bottom: 8px;
  }

  .sos-access-head p {
    color: var(--muted);
    font-size: 0.96rem;
  }

  .sos-access-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .sos-access-card {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 22px;
    padding: 26px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 18px;
    box-shadow: 0 10px 26px rgba(15, 41, 48, 0.04);
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
  }

  .sos-access-card:hover {
    transform: translateY(-5px);
    border-color: rgba(31, 111, 120, 0.34);
    box-shadow: 0 20px 38px rgba(31, 111, 120, 0.12);
  }

  .sos-access-card h3 {
    font-size: 1.18rem;
    margin-bottom: 8px;
  }

  .sos-access-card p {
    color: var(--muted);
    font-size: 0.92rem;
  }

  @media (max-width: 980px) {
    .sos-contact-hero__watermark {
      right: -36px;
      opacity: 0.1;
    }

    .sos-join-grid,
    .sos-access-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .sos-contact-hero {
      padding: 64px 0 70px;
    }

    .sos-form-grid,
    .sos-social-list {
      grid-template-columns: 1fr;
    }

    .sos-form-actions .sos-btn {
      width: 100%;
    }
  }
`;

const JOIN_ROLES = [
  'Hospital Onboarding',
  'Medical Officer (MO)',
  'Nurse',
  'Caretaker',
  'Security Staff'
];

export default function ContactPage() {
  const [role, setRole] = useState(JOIN_ROLES[0]);
  const [form, setForm] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    city: '',
    message: ''
  });
  const [submittedNote, setSubmittedNote] = useState('');
  const [copiedField, setCopiedField] = useState('');

  const hideBrokenLogo = (e) => {
    e.currentTarget.style.display = 'none';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      setCopiedField('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const summary = [
      `Shafi SOS Join Request`,
      `Category: ${role}`,
      `Name: ${form.name || '-'}`,
      `Hospital/Org: ${form.organization || '-'}`,
      `Phone: ${form.phone || '-'}`,
      `Email: ${form.email || '-'}`,
      `City: ${form.city || '-'}`,
      `Notes: ${form.message || '-'}`
    ].join('\n');

    const baseWhatsApp = WHATSAPP_URL.includes('?') ? `${WHATSAPP_URL}&` : `${WHATSAPP_URL}?`;
    const waHref = `${baseWhatsApp}text=${encodeURIComponent(summary)}`;

    setSubmittedNote('Request prepared. Opening WhatsApp desk—or you can also email us directly.');
    window.open(waHref, '_blank', 'noopener,noreferrer');
  };

  const mailtoHref = `mailto:${SHAFISOS_EMAIL}?subject=${encodeURIComponent(
    `Shafi SOS Inquiry - ${role}`
  )}`;

  return (
    <div className="sos-contact">
      <style>{contactStyles}</style>

      {/* Dark Hero Section with custom logo watermark */}
      <section className="sos-contact-hero">
        <img
          src={LOGO_SRC}
          alt=""
          aria-hidden="true"
          className="sos-contact-hero__watermark"
          onError={hideBrokenLogo}
        />

        <div className="wrap">
          <div className="sos-contact-hero__inner">
            <div className="sos-contact-hero__pills">
              <span className="sos-contact-hero__pill">
                <img
                  src={LOGO_SRC}
                  alt="Shafi SOS logo"
                  className="sos-contact-hero__pill-logo"
                  onError={hideBrokenLogo}
                />
                Join Now
              </span>
              <span className="sos-contact-hero__pill sos-contact-hero__pill--solid">Fast Onboarding</span>
              <span className="sos-contact-hero__pill">Verified Portals</span>
            </div>

            <h1>
              Onboard Your Hospital or <span>Join Shafi SOS</span>
            </h1>
            <p>
              Submit your onboarding details, access the Hospital &amp; Admin portals, or connect with our team via email and social channels.
            </p>

            <div className="sos-contact-hero__actions">
              <a href="#join-form" className="sos-hero-btn sos-hero-btn--primary">
                Start Onboarding
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="sos-hero-btn sos-hero-btn--ghost">
                WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="join-form" className="sos-contact__sec">
        <div className="wrap sos-join-grid">
          <form className="sos-form-card" onSubmit={handleSubmit}>
            <span className="sos-tag">Join Now · Quick Onboarding</span>
            <h2>Start With Shafi SOS</h2>
            <p className="sos-form-card__sub">
              Select your category and fill in your details. Hospitals get verified by Admin before activating a subscription plan.
            </p>

            <div className="sos-role-pills" role="group" aria-label="Onboarding category">
              {JOIN_ROLES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`sos-role-pill ${role === item ? 'sos-role-pill--active' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="sos-form-grid">
              <div className="sos-field">
                <label htmlFor="sos-name">Full Name *</label>
                <input
                  id="sos-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Dr. / Admin / Applicant Name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="sos-field">
                <label htmlFor="sos-org">Hospital / Clinic / Team</label>
                <input
                  id="sos-org"
                  name="organization"
                  type="text"
                  placeholder="e.g. City Care Hospital"
                  value={form.organization}
                  onChange={handleChange}
                />
              </div>

              <div className="sos-field">
                <label htmlFor="sos-phone">Phone / WhatsApp *</label>
                <input
                  id="sos-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="sos-field">
                <label htmlFor="sos-email">Email ID *</label>
                <input
                  id="sos-email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@hospital.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="sos-field sos-field--full">
                <label htmlFor="sos-city">City / State</label>
                <input
                  id="sos-city"
                  name="city"
                  type="text"
                  placeholder="e.g. Surat / Vadodara / Ahmedabad, Gujarat"
                  value={form.city}
                  onChange={handleChange}
                />
              </div>

              <div className="sos-field sos-field--full">
                <label htmlFor="sos-message">Requirements or Notes</label>
                <textarea
                  id="sos-message"
                  name="message"
                  rows={4}
                  placeholder="Share shift requirements (MO, Nurse, Caretaker, Security), subscription interest, or credentials..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="sos-form-actions">
              <button type="submit" className="sos-btn sos-btn--primary">
                Join Now via WhatsApp
              </button>
              <a href={mailtoHref} className="sos-btn sos-btn--outline">
                Send via Email
              </a>
            </div>

            {submittedNote && <div className="sos-status-banner">{submittedNote}</div>}
          </form>

          <div className="sos-side-stack">
            <div className="sos-side-card">
              <span className="sos-tag">Direct Channels</span>
              <h3>Reach Shafi SOS</h3>
              <p>Official contact details for hospital verification, subscriptions, and support.</p>

              <div className="sos-contact-box">
                <div>
                  <small>Official Email</small>
                  <a href={mailtoHref}>{SHAFISOS_EMAIL}</a>
                </div>
                <button
                  type="button"
                  className="sos-copy-btn"
                  onClick={() => handleCopy('email', SHAFISOS_EMAIL)}
                >
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="sos-contact-box">
                <div>
                  <small>Phone / Desk</small>
                  <a href={`tel:${SHAFISOS_PHONE.replace(/[^+\d]/g, '')}`}>{SHAFISOS_PHONE}</a>
                </div>
                <button
                  type="button"
                  className="sos-copy-btn"
                  onClick={() => handleCopy('phone', SHAFISOS_PHONE)}
                >
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="sos-side-card">
              <span className="sos-tag">Social Media</span>
              <h3>Follow Shafi SOS</h3>
              <p>Updates, announcements, and direct messages across our official handles.</p>

              <div className="sos-social-list">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="sos-social-tile"
                  >
                    <span className="sos-social-tile__icon">{item.icon}</span>
                    <div>
                      <strong>{item.name}</strong>
                      <small>{item.handle}</small>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sos-contact__sec sos-contact__sec--soft">
        <div className="wrap">
          <div className="sos-access-head">
            <span className="sos-tag">Portals &amp; App</span>
            <h2>Hospital Panel, Mobile App &amp; Admin Access</h2>
            <p>
              Jump directly to the workspace built for your role—or review our founding team before reaching out.
            </p>
          </div>

          <div className="sos-access-grid">
            <article className="sos-access-card">
              <div>
                <span className="sos-tag">Hospital Panel</span>
                <h3>Hospital Portal</h3>
                <p>
                  For approved subscription hospitals to post urgent MO, nurse, caretaker, and security shifts.
                </p>
              </div>
              <a
                href={HOSPITAL_PORTAL_URL}
                target="_blank"
                rel="noopener"
                className="sos-btn sos-btn--primary"
              >
                Open hospital.shafisos.com
              </a>
            </article>

            <article className="sos-access-card">
              <div>
                <span className="sos-tag">Mobile App</span>
                <h3>Workforce App</h3>
                <p>
                  For Medical Officers, nurses, caretakers, and security personnel to verify and accept duties.
                </p>
              </div>
              <a
                href={MOBILE_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="sos-btn sos-btn--outline"
              >
                Get Mobile App
              </a>
            </article>

            <article className="sos-access-card">
              <div>
                <span className="sos-tag">Admin Control</span>
                <h3>Admin Verification Panel</h3>
                <p>
                  Authorized team portal for hospital approvals, credentials review, and subscription management.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href={ADMIN_PORTAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="sos-btn sos-btn--outline"
                >
                  Open admin.shafisos.com
                </a>
                <Link to="/team" className="sos-btn sos-btn--outline">
                  Team Roles
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}