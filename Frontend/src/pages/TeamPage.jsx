import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../data/navigation';
import { teamMembers } from '../data/team';

// Apna logo path yahan set karein (e.g. '/logo.png' ya import logo from '../assets/logo.png')
const LOGO_SRC = '/logo/shafilogo.png';

const teamStyles = `
  .sos-team {
    --teal: #1f6f78;
    --mint: #4db393;
    --ink: #0f2930;
    --muted: #4b6770;
    --soft: #f4f9f8;
    --line: rgba(31, 111, 120, 0.16);
    --grad: linear-gradient(135deg, #1f6f78 0%, #4db393 100%);
    background: #ffffff;
    color: var(--ink);
  }

  .sos-team .wrap {
    width: min(1160px, 92%);
    margin: 0 auto;
  }

  /* --- DARK HERO (MATCHING HOME, ABOUT & HOW IT WORKS) --- */
  .sos-team-hero {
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

  .sos-team-hero__watermark {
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

  .sos-team-hero__inner {
    position: relative;
    z-index: 2;
    max-width: 780px;
  }

  .sos-team-hero__pills {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-bottom: 22px;
  }

  .sos-team-hero__pill {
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

  .sos-team-hero__pill-logo {
    width: 18px;
    height: 18px;
    object-fit: contain;
    border-radius: 4px;
  }

  .sos-team-hero__pill--solid {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
  }

  .sos-team-hero h1 {
    font-size: clamp(2.15rem, 4.6vw, 3.6rem);
    line-height: 1.08;
    letter-spacing: -0.03em;
    font-weight: 800;
    margin: 0 0 18px;
    color: #ffffff;
  }

  .sos-team-hero h1 span {
    color: var(--mint);
  }

  .sos-team-hero p {
    font-size: clamp(1rem, 1.4vw, 1.12rem);
    line-height: 1.6;
    color: rgba(232, 246, 244, 0.78);
    max-width: 640px;
    margin: 0;
  }

  .sos-team-hero__actions {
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

  /* --- TEAM DECK SECTION --- */
  .sos-team__sec {
    padding: clamp(52px, 6vw, 88px) 0 clamp(68px, 8vw, 108px);
    background: linear-gradient(180deg, #f7fbfa 0%, #ffffff 18%, #ffffff 100%);
  }

  .sos-deck {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: clamp(24px, 3vw, 38px);
  }

  .sos-member {
    position: sticky;
    top: calc(84px + var(--stack-i, 0) * 16px);
    z-index: calc(10 + var(--stack-i, 0));
    display: grid;
    grid-template-columns: minmax(270px, 340px) minmax(0, 1fr);
    gap: clamp(22px, 3.2vw, 38px);
    align-items: center;
    background: linear-gradient(180deg, #ffffff 0%, #fafdfc 100%);
    border: 1px solid var(--line);
    border-radius: 28px;
    padding: clamp(20px, 2.8vw, 32px);
    box-shadow:
      0 -6px 24px rgba(15, 41, 48, 0.04),
      0 22px 52px rgba(15, 41, 48, 0.11);
    overflow: clip;
    transition:
      transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.3s ease,
      border-color 0.3s ease;
  }

  .sos-member:hover {
    border-color: rgba(77, 179, 147, 0.42);
    box-shadow:
      0 -6px 24px rgba(15, 41, 48, 0.05),
      0 26px 56px rgba(31, 111, 120, 0.15);
  }

  .sos-member::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--grad);
  }

  .sos-member--reverse {
    grid-template-columns: minmax(0, 1fr) minmax(270px, 340px);
  }

  .sos-member--reverse .sos-member__media {
    order: 2;
  }

  .sos-member--reverse .sos-member__body {
    order: 1;
  }

  .sos-member__media {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 4.1;
    min-height: 250px;
    border-radius: 22px;
    overflow: hidden;
    background:
      radial-gradient(circle at 25% 20%, rgba(77, 179, 147, 0.24), transparent 60%),
      linear-gradient(155deg, rgba(31, 111, 120, 0.1), rgba(77, 179, 147, 0.16));
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
  }

  .sos-member__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .sos-member:hover .sos-member__media img {
    transform: scale(1.03);
  }

  .sos-member__fallback {
    font-size: clamp(2.4rem, 4vw, 3.4rem);
    font-weight: 800;
    letter-spacing: -0.04em;
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-member__index {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(8px);
    border: 1px solid var(--line);
    color: var(--teal);
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .sos-member__spine {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 13px;
    border-radius: 999px;
    background: var(--soft);
    border: 1px solid var(--line);
    color: var(--teal);
    font-size: 0.78rem;
    font-weight: 700;
    margin-bottom: 10px;
  }

  .sos-member__spine::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--grad);
  }

  .sos-member__body {
    min-width: 0;
  }

  .sos-member__body h2 {
    font-size: clamp(1.45rem, 2.6vw, 2.05rem);
    letter-spacing: -0.025em;
    line-height: 1.15;
    margin-bottom: 8px;
  }

  .sos-member__bio {
    color: var(--muted);
    font-size: clamp(0.92rem, 1.1vw, 1rem);
    line-height: 1.65;
    margin-bottom: 18px;
  }

  .sos-member__meta {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 18px;
  }

  .sos-meta-box {
    background: var(--soft);
    border: 1px solid var(--line);
    border-radius: 15px;
    padding: 12px 14px;
    min-width: 0;
  }

  .sos-meta-box small {
    display: block;
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--teal);
    margin-bottom: 4px;
  }

  .sos-meta-box strong,
  .sos-meta-box a {
    display: block;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--ink);
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .sos-phone-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sos-copy-btn {
    flex-shrink: 0;
    padding: 4px 9px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: #ffffff;
    color: var(--teal);
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .sos-copy-btn:hover {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
  }

  .sos-member__points {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 8px;
    color: var(--muted);
    font-size: 0.9rem;
  }

  .sos-member__points li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }

  .sos-member__points li::before {
    content: '✓';
    color: var(--teal);
    font-weight: 800;
    flex-shrink: 0;
  }

  .sos-team__cta {
    position: relative;
    z-index: 30;
    margin-top: clamp(40px, 5vw, 60px);
    background: linear-gradient(135deg, #f4f9f8 0%, #e9f5f1 100%);
    border: 1px solid var(--line);
    border-radius: 26px;
    padding: clamp(22px, 3vw, 36px);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    box-shadow: 0 18px 40px rgba(15, 41, 48, 0.08);
  }

  .sos-team__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .sos-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 22px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.92rem;
    text-decoration: none;
    border: 1px solid transparent;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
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
    transform: translateY(-2px);
  }

  @media (max-width: 960px) {
    .sos-team-hero__watermark {
      right: -36px;
      opacity: 0.1;
    }

    .sos-member,
    .sos-member--reverse {
      top: calc(74px + var(--stack-i, 0) * 10px);
      grid-template-columns: 1fr;
      gap: 18px;
      border-radius: 22px;
    }

    .sos-member--reverse .sos-member__media,
    .sos-member--reverse .sos-member__body {
      order: unset;
    }

    .sos-member__media {
      aspect-ratio: 16 / 9;
      min-height: 190px;
      max-height: 250px;
    }
  }

  @media (max-width: 580px) {
    .sos-team-hero {
      padding: 64px 0 70px;
    }

    .sos-team .wrap {
      width: 94%;
    }

    .sos-member__meta {
      grid-template-columns: 1fr;
    }

    .sos-team__actions,
    .sos-btn {
      width: 100%;
    }
  }
`;

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function TeamPage() {
  const [brokenImages, setBrokenImages] = useState({});
  const [copiedKey, setCopiedKey] = useState('');

  const hideBrokenLogo = (e) => {
    e.currentTarget.style.display = 'none';
  };

  const handleCopyPhone = async (key, phone) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      setCopiedKey('');
    }
  };

  return (
    <div className="sos-team">
      <style>{teamStyles}</style>

      {/* Dark Hero Section with custom logo watermark */}
      <section className="sos-team-hero">
        <img
          src={LOGO_SRC}
          alt=""
          aria-hidden="true"
          className="sos-team-hero__watermark"
          onError={hideBrokenLogo}
        />

        <div className="wrap">
          <div className="sos-team-hero__inner">
            <div className="sos-team-hero__pills">
              <span className="sos-team-hero__pill">
                <img
                  src={LOGO_SRC}
                  alt="Shafi SOS logo"
                  className="sos-team-hero__pill-logo"
                  onError={hideBrokenLogo}
                />
                Founding Team
              </span>
              <span className="sos-team-hero__pill sos-team-hero__pill--solid">4 Co-Founders</span>
              <span className="sos-team-hero__pill">Since 2026</span>
            </div>

            <h1>
              4 Builders Behind <span>Shafi SOS</span>
            </h1>
            <p>
              Scroll to stack each co-founder's profile like a book—alternating left and right layouts with role, education, origin, and direct contact.
            </p>

            <div className="sos-team-hero__actions">
              <Link to="/contact" className="sos-hero-btn sos-hero-btn--primary">
                Contact &amp; Onboarding
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="sos-hero-btn sos-hero-btn--ghost"
              >
                WhatsApp Founders
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sos-team__sec">
        <div className="wrap">
          <div className="sos-deck">
            {teamMembers.map((member, index) => {
              const isReverse = index % 2 === 1;
              const phone = member.phone || '+91 98765 43210';
              const cleanPhone = phone.replace(/[^+\d]/g, '');
              const education = member.education || member.course || 'Computer Science & Engineering';
              const origin = member.location || member.from || 'Gujarat, India';
              const highlights = member.highlights || [
                'Owns core workflows and quality checks for their pillar',
                'Coordinates directly with hospital partners and verification leads'
              ];

              return (
                <article
                  key={member.name || index}
                  style={{ '--stack-i': index }}
                  className={`sos-member ${isReverse ? 'sos-member--reverse' : ''}`}
                >
                  <div className="sos-member__media">
                    <span className="sos-member__index">Chapter 0{index + 1}</span>
                    {!brokenImages[member.name] && member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [member.name]: true }))
                        }
                      />
                    ) : (
                      <span className="sos-member__fallback">{getInitials(member.name)}</span>
                    )}
                  </div>

                  <div className="sos-member__body">
                    <div className="sos-member__spine">{member.role}</div>

                    <h2>{member.name}</h2>
                    <p className="sos-member__bio">
                      {member.bio || member.desc || 'Building reliable digital infrastructure for Shafi SOS.'}
                    </p>

                    <div className="sos-member__meta">
                      <div className="sos-meta-box">
                        <small>Education / Course</small>
                        <strong>{education}</strong>
                      </div>
                      <div className="sos-meta-box">
                        <small>From / Base</small>
                        <strong>{origin}</strong>
                      </div>
                      <div className="sos-meta-box">
                        <small>Role Ownership</small>
                        <strong>{member.role}</strong>
                      </div>
                      <div className="sos-meta-box">
                        <small>Phone</small>
                        <div className="sos-phone-row">
                          <a href={`tel:${cleanPhone}`}>{phone}</a>
                          <button
                            type="button"
                            className="sos-copy-btn"
                            onClick={() => handleCopyPhone(`${index}`, phone)}
                          >
                            {copiedKey === `${index}` ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                      </div>
                    </div>

                    <ul className="sos-member__points">
                      {highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="sos-team__cta">
            <div>
              <h3 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.45rem)', marginBottom: '6px' }}>
                Want to connect with our founding team?
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Reach out for hospital onboarding, subscription queries, or workforce verification.
              </p>
            </div>
            <div className="sos-team__actions">
              <Link to="/contact" className="sos-btn sos-btn--primary">
                Contact &amp; Onboarding
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="sos-btn sos-btn--outline"
              >
                WhatsApp Founders
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}