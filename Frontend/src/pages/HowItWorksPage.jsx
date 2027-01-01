import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../data/navigation';

// Apna logo path yahan set karein (e.g. '/logo.png' ya import logo from '../assets/logo.png')
const LOGO_SRC = '/logo/shafilogo.png';

const howStyles = `
  .sos-hiw {
    --teal: #1f6f78;
    --mint: #4db393;
    --ink: #0f2930;
    --muted: #47626b;
    --soft: #f4f9f8;
    --line: rgba(31, 111, 120, 0.16);
    --grad: linear-gradient(135deg, #1f6f78 0%, #4db393 100%);
    background: #ffffff;
    color: var(--ink);
  }

  .sos-hiw .wrap {
    width: min(1240px, 94%);
    margin: 0 auto;
  }

  /* --- DARK HERO (MATCHING ABOUT & HOME SCREENSHOT) --- */
  .sos-hiw-hero {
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

  .sos-hiw-hero__watermark {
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

  .sos-hiw-hero__inner {
    position: relative;
    z-index: 2;
    max-width: 780px;
  }

  .sos-hiw-hero__pills {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-bottom: 22px;
  }

  .sos-hiw-hero__pill {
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

  .sos-hiw-hero__pill-logo {
    width: 18px;
    height: 18px;
    object-fit: contain;
    border-radius: 4px;
  }

  .sos-hiw-hero__pill--solid {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
  }

  .sos-hiw-hero h1 {
    font-size: clamp(2.15rem, 4.6vw, 3.6rem);
    line-height: 1.08;
    letter-spacing: -0.03em;
    font-weight: 800;
    margin: 0 0 18px;
    color: #ffffff;
  }

  .sos-hiw-hero h1 span {
    color: var(--mint);
  }

  .sos-hiw-hero p {
    font-size: clamp(1rem, 1.4vw, 1.12rem);
    line-height: 1.6;
    color: rgba(232, 246, 244, 0.78);
    max-width: 640px;
    margin: 0;
  }

  .sos-hiw-hero__actions {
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
  .sos-hiw__sec {
    padding: 80px 0;
  }

  .sos-hiw__sec--soft {
    background: var(--soft);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .sos-hiw__head {
    max-width: 680px;
    margin-bottom: 44px;
  }

  .sos-hiw__tag {
    display: inline-block;
    padding: 5px 12px;
    border-radius: 999px;
    background: rgba(31, 111, 120, 0.08);
    border: 1px solid var(--line);
    color: var(--teal);
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 12px;
  }

  .sos-hiw__head h2 {
    font-size: clamp(1.65rem, 3.1vw, 2.3rem);
    letter-spacing: -0.025em;
    margin-bottom: 8px;
  }

  .sos-hiw__head p {
    color: var(--muted);
    font-size: 0.98rem;
  }

  .sos-timeline {
    position: relative;
    display: grid;
    gap: 54px;
    padding: 12px 0;
  }

  .sos-timeline__rail {
    position: absolute;
    top: 24px;
    bottom: 24px;
    left: 50%;
    width: 4px;
    transform: translateX(-50%);
    background: rgba(31, 111, 120, 0.14);
    border-radius: 999px;
    overflow: hidden;
  }

  .sos-timeline__fill {
    width: 100%;
    height: calc(var(--flow-progress, 0) * 100%);
    background: var(--grad);
    border-radius: 999px;
    transition: height 0.08s linear;
  }

  .sos-flow-row {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 84px 1fr;
    align-items: center;
    gap: 20px;
  }

  .sos-flow-node {
    grid-column: 2;
    justify-self: center;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: #ffffff;
    border: 3px solid rgba(31, 111, 120, 0.25);
    color: var(--teal);
    font-weight: 800;
    font-size: 0.95rem;
    display: grid;
    place-items: center;
    z-index: 2;
    box-shadow: 0 10px 24px rgba(15, 41, 48, 0.08);
    transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
  }

  .sos-flow-row.is-active .sos-flow-node {
    background: var(--grad);
    color: #ffffff;
    border-color: #ffffff;
    transform: scale(1.1);
    box-shadow: 0 14px 28px rgba(31, 111, 120, 0.28);
  }

  .sos-flow-card {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 22px;
    padding: 24px;
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 20px;
    align-items: center;
    box-shadow: 0 12px 30px rgba(15, 41, 48, 0.05);
    opacity: 0.55;
    transform: translateY(18px);
    transition: opacity 0.45s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .sos-flow-row.is-active .sos-flow-card {
    opacity: 1;
    transform: translateY(0);
    border-color: rgba(31, 111, 120, 0.32);
    box-shadow: 0 18px 38px rgba(31, 111, 120, 0.12);
  }

  .sos-flow-card:hover {
    transform: translateY(-4px);
    border-color: rgba(77, 179, 147, 0.45);
  }

  .sos-flow-row--left .sos-flow-card {
    grid-column: 1;
  }

  .sos-flow-row--right .sos-flow-card {
    grid-column: 3;
  }

  .sos-flow-media {
    width: 120px;
    height: 104px;
    border-radius: 16px;
    background: linear-gradient(145deg, #f4f9f8, #e6f3ef);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
    overflow: hidden;
  }

  .sos-flow-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .sos-flow-card h3 {
    font-size: 1.18rem;
    margin-bottom: 6px;
  }

  .sos-flow-card p {
    color: var(--muted);
    font-size: 0.93rem;
    margin-bottom: 10px;
  }

  .sos-flow-meta {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--teal);
    background: var(--soft);
    border: 1px solid var(--line);
    padding: 4px 10px;
    border-radius: 999px;
  }

  .sos-dual {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }

  .sos-track {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 22px;
    padding: 28px;
    box-shadow: 0 10px 26px rgba(15, 41, 48, 0.04);
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
  }

  .sos-track:hover {
    transform: translateY(-4px);
    border-color: rgba(31, 111, 120, 0.34);
    box-shadow: 0 18px 36px rgba(31, 111, 120, 0.12);
  }

  .sos-track__badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--soft);
    border: 1px solid var(--line);
    color: var(--teal);
    font-size: 0.75rem;
    font-weight: 800;
    margin-bottom: 12px;
  }

  .sos-track h3 {
    font-size: 1.22rem;
    margin-bottom: 14px;
  }

  .sos-track ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 12px;
    color: var(--muted);
    font-size: 0.94rem;
  }

  .sos-track li::before {
    content: '✓';
    color: var(--teal);
    font-weight: 800;
    margin-right: 10px;
  }

  .sos-hiw__cta {
    margin-top: 38px;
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

  @media (max-width: 900px) {
    .sos-hiw-hero__watermark {
      right: -36px;
      opacity: 0.1;
    }
    .sos-timeline__rail {
      left: 26px;
      transform: none;
    }
    .sos-flow-row {
      grid-template-columns: 54px 1fr;
      gap: 16px;
    }
    .sos-flow-node {
      grid-column: 1;
    }
    .sos-flow-row--left .sos-flow-card,
    .sos-flow-row--right .sos-flow-card {
      grid-column: 2;
    }
    .sos-flow-card {
      grid-template-columns: 88px 1fr;
      padding: 18px;
      gap: 14px;
    }
    .sos-flow-media {
      width: 88px;
      height: 82px;
    }
    .sos-dual {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .sos-hiw-hero {
      padding: 64px 0 70px;
    }
    .sos-hiw__sec {
      padding: 56px 0;
    }
  }
`;

const flowSteps = [
  {
    step: '01',
    side: 'left',
    tag: 'Hospital Panel · Subscription',
    title: 'Hospital Registers & Gets Admin Approval',
    desc: 'Hospital signs up, submits facility details, gets verified by Admin, and activates a subscription plan.',
    image: '/images/step-1.png',
    fallbackIcon: '🏥'
  },
  {
    step: '02',
    side: 'right',
    tag: 'Urgent Duty Request',
    title: 'Post Shift for MO, Nurse, Caretaker or Security',
    desc: 'Specify department, timing, urgency, and required role—whether an ER Medical Officer or night guard.',
    image: '/images/step-2.png',
    fallbackIcon: '📋'
  },
  {
    step: '03',
    side: 'left',
    tag: 'Mobile App Alerts',
    title: 'Verified Workforce Matches & Accepts',
    desc: 'Eligible, credential-checked profiles in the mobile app receive alerts and confirm availability fast.',
    image: '/images/step-3.png',
    fallbackIcon: '📲'
  },
  {
    step: '04',
    side: 'right',
    tag: 'Live Accountability',
    title: 'Duty Execution & Roster Tracking',
    desc: 'Shift status, attendance, and handovers stay visible across the Hospital Panel and Admin oversight.',
    image: '/images/step-4.png',
    fallbackIcon: '✅'
  }
];

const hospitalPoints = [
  'Register once and get verified by Shafi SOS Admin.',
  'Operate under a clear subscription plan with branch visibility.',
  'Raise urgent duty requests for MOs, nurses, caretakers, and security.',
  'Track confirmations and completed shifts without manual calling.'
];

const workforcePoints = [
  'Onboard via mobile app with ID and role credentials.',
  'Receive shift alerts matched to your role and availability.',
  'Review duty timings and hospital details before accepting.',
  'Build a verified shift record across partner facilities.'
];

export default function HowItWorksPage() {
  const flowRef = useRef(null);
  const rowRefs = useRef([]);
  const [activeMap, setActiveMap] = useState({ 0: true });
  const [brokenImgs, setBrokenImgs] = useState({});

  const hideBrokenLogo = (e) => {
    e.currentTarget.style.display = 'none';
  };

  useEffect(() => {
    const updateProgress = () => {
      const el = flowRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = rect.height - viewH * 0.35;
      const passed = viewH * 0.65 - rect.top;
      const progress = total > 0 ? Math.min(Math.max(passed / total, 0), 1) : 0;
      el.style.setProperty('--flow-progress', progress.toFixed(4));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.idx);
          if (entry.isIntersecting) {
            setActiveMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.25 }
    );

    rowRefs.current.forEach((row) => row && observer.observe(row));
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div className="sos-hiw">
      <style>{howStyles}</style>

      {/* Dark Hero Section with custom logo watermark */}
      <section className="sos-hiw-hero">
        <img
          src={LOGO_SRC}
          alt=""
          aria-hidden="true"
          className="sos-hiw-hero__watermark"
          onError={hideBrokenLogo}
        />

        <div className="wrap">
          <div className="sos-hiw-hero__inner">
            <div className="sos-hiw-hero__pills">
              <span className="sos-hiw-hero__pill">
                <img
                  src={LOGO_SRC}
                  alt="Shafi SOS logo"
                  className="sos-hiw-hero__pill-logo"
                  onError={hideBrokenLogo}
                />
                Operations Flow
              </span>
              <span className="sos-hiw-hero__pill sos-hiw-hero__pill--solid">4-Step Dispatch</span>
              <span className="sos-hiw-hero__pill">Live Roster Tracking</span>
            </div>

            <h1>
              How Shafi SOS <span>Operates</span>
            </h1>
            <p>
              From hospital approval and subscription activation to instant mobile shift confirmations—built for speed and accountability.
            </p>

            <div className="sos-hiw-hero__actions">
              <Link to="/contact" className="sos-hero-btn sos-hero-btn--primary">
                Onboard Your Hospital
              </Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="sos-hero-btn sos-hero-btn--ghost">
                WhatsApp Team
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sos-hiw__sec">
        <div className="wrap">
          <div className="sos-hiw__head">
            <span className="sos-hiw__tag">End-to-End Flow</span>
            <h2>From Duty Request to Confirmed Shift</h2>
            <p>
              Follow the live progress rail as each stage unlocks across the Hospital Panel, Admin verification, and mobile app.
            </p>
          </div>

          <div className="sos-timeline" ref={flowRef}>
            <div className="sos-timeline__rail">
              <div className="sos-timeline__fill" />
            </div>

            {flowSteps.map((item, idx) => (
              <div
                key={item.step}
                data-idx={idx}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className={`sos-flow-row sos-flow-row--${item.side} ${activeMap[idx] ? 'is-active' : ''}`}
              >
                <article className="sos-flow-card">
                  <div className="sos-flow-media">
                    {!brokenImgs[item.step] ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={() =>
                          setBrokenImgs((prev) => ({ ...prev, [item.step]: true }))
                        }
                      />
                    ) : (
                      <span style={{ fontSize: '2rem' }} aria-hidden="true">
                        {item.fallbackIcon}
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="sos-flow-meta">{item.tag}</span>
                    <h3 style={{ marginTop: '8px' }}>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>

                <div className="sos-flow-node">{item.step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sos-hiw__sec sos-hiw__sec--soft">
        <div className="wrap">
          <div className="sos-hiw__head">
            <span className="sos-hiw__tag">Role Journey</span>
            <h2>Built for Both Sides of Care</h2>
            <p>Clear responsibilities for subscription hospitals and verified workforce users.</p>
          </div>

          <div className="sos-dual">
            <article className="sos-track">
              <span className="sos-track__badge">Hospital Panel</span>
              <h3>For Approved Hospitals</h3>
              <ul>
                {hospitalPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>

            <article className="sos-track">
              <span className="sos-track__badge">Workforce App</span>
              <h3>For MOs, Nurses, Caretakers &amp; Security</h3>
              <ul>
                {workforcePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="sos-hiw__cta">
            <Link to="/contact" className="sos-btn sos-btn--primary">
              Onboard Your Hospital
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="sos-btn sos-btn--outline">
              WhatsApp Team
            </a>
            <Link to="/team" className="sos-btn sos-btn--outline">
              Meet the Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}