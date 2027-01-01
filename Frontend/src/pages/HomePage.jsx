import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { pillars, steps } from '../data/platform';
import { WHATSAPP_URL } from '../data/navigation';
import { teamMembers } from '../data/team';
import TeamCard from '../components/TeamCard';

const SLIDE_DURATION_MS = 4500;

const networkStats = [
  { key: 'hospitals', label: 'Total Hospitals', value: 10, suffix: '+', note: 'Multi-bed & emergency units' },
  { key: 'medical', label: 'Medical Officers', value: 122, suffix: '+', note: 'MOs, nurses & caretakers' },
  { key: 'security', label: 'Total Doctors', value: 19, suffix: '+', note: 'Trained doctors & staff' },
  { key: 'total', label: 'Total Network', value: 151, suffix: '+', note: 'Verified active workforce' }
];

const heroSlides = [
  {
    id: 'mo-dispatch',
    badge: '01 / 03 · Emergency Triage',
    title: 'On-Demand MOs, Nurses, Caretakers & Security',
    subtitle:
      'Direct edge-to-edge dispatch connecting hospitals with verified Medical Officers, ICU/ward nurses, attendants, and trained guards.',
    image: '/images/hero-sos-1.jpg',
    fallbackImage: '/logo/shafilogo.png',
    tag: '24/7 Duty Coverage',
    metric: 'ER & Night Ward Ready'
  },
  {
    id: 'icu-nursing',
    badge: '02 / 03 · Critical Care Grid',
    title: 'Zero-Gap ICU, Ward & Bedside Continuity',
    subtitle:
      'Structured shift handovers and vetted clinical attendants for night surges, post-op recovery, and long-stay care.',
    image: '/images/hero-sos-2.jpg',
    fallbackImage: '/logo/shafilogo.png',
    tag: 'Verified Clinicians',
    metric: 'ICU & Post-Op Handover'
  },
  {
    id: 'perimeter-security',
    badge: '03 / 03 · Safe Zones',
    title: 'Disciplined ER Gate & Perimeter Security',
    subtitle:
      'Rapid-response hospital guards for crowd control, visitor screening, and safe emergency bays around the clock.',
    image: '/images/hero-sos-3.jpg',
    fallbackImage: '/logo/shafilogo.png',
    tag: 'Rapid Deployment',
    metric: 'Perimeter & Bay Guard'
  }
];

const staffingRoles = [
  {
    id: 'mo',
    tab: 'Medical Officers',
    title: 'Verified Medical Officers (MOs)',
    desc: 'Immediate duty coverage for casualty, night wards, triage, and emergency stabilization.',
    points: [
      'Duty-ready clinical profiles with verification',
      'Fast shift acceptance for night & weekend gaps',
      'Clear handover notes with hospital supervisors'
    ]
  },
  {
    id: 'nurse',
    tab: 'Nurses',
    title: 'ICU & Ward Nursing Staff',
    desc: 'Skilled nursing support for critical care monitoring, post-op recovery, and inpatient floors.',
    points: [
      'Shift-aligned allocation across ICU, ER & general wards',
      'Reduced burnout during seasonal patient spikes',
      'Structured attendance & duty continuity'
    ]
  },
  {
    id: 'caretaker',
    tab: 'Caretakers',
    title: 'Patient Caretakers & Attendants',
    desc: 'Compassionate bedside assistance for elderly, immobile, and long-stay patients.',
    points: [
      'Mobility, hygiene & comfort support around the clock',
      'Background-screened attendants for families & wards',
      'Flexible short-term and emergency deployments'
    ]
  },
  {
    id: 'security',
    tab: 'Security',
    title: 'Hospital Security Personnel',
    desc: 'Disciplined perimeter, ER gate, and crowd-control guards to keep care zones safe.',
    points: [
      'Rapid deployment for high-footfall emergency bays',
      'Visitor management & escalation readiness',
      'Coordinated shift rosters with hospital admin'
    ]
  }
];

const departments = [
  { title: 'Emergency & Casualty', desc: 'Rapid relief for sudden night-shift surges and trauma admissions.' },
  { title: 'ICU & Critical Care', desc: 'Structured shift handovers for high-dependency patient monitoring.' },
  { title: 'General & Surgical Wards', desc: 'Predictable coverage across inpatient floors and recovery units.' },
  { title: 'Caretaker & Attendant Desk', desc: 'Dedicated bedside support for recovery and long-stay care.' },
  { title: 'Security & Access Control', desc: 'Safe ER entries, night patrols, and crowd management.' },
  { title: 'Multi-Branch Networks', desc: 'Unified roster visibility across city clinics and partner hospitals.' }
];

const faqs = [
  {
    q: 'What staff categories can hospitals request on Shafi SOS?',
    a: 'Hospitals can request urgent or scheduled coverage across Medical Officers (MOs), nurses, patient caretakers, and trained security personnel.'
  },
  {
    q: 'How are the hospital, medical user, and security counts maintained?',
    a: 'The summary strip reflects your onboarding roster metrics—you can update networkStats directly or wire it to your API endpoint when ready.'
  },
  {
    q: 'How can a hospital or workforce team join Shafi SOS?',
    a: 'Tap Partner With Us or Message on WhatsApp to start verification and onboarding with our 4 co-founders.'
  }
];

const homeStyles = `
  .sos-home {
    --teal: #1f6f78;
    --mint: #4db393;
    --dark: #091d23;
    --ink: #0f2930;
    --muted: #47626b;
    --tint: #eaf3f1;
    --line: rgba(31, 111, 120, 0.18);
    --grad: linear-gradient(135deg, #1f6f78 0%, #4db393 100%);
    --slide-ms: ${SLIDE_DURATION_MS}ms;
    background: #eef5f4;
    color: var(--ink);
    overflow-x: clip;
  }

  .sos-home .wrap {
    width: 100%;
    max-width: min(1380px, 100%);
    margin: 0 auto;
    padding-inline: clamp(14px, 2.5vw, 36px);
  }

  /* Full-bleed edge-to-edge hero directly below Navbar */
  .sos-hero-full {
    position: relative;
    width: 100%;
    height: clamp(470px, 69vh, 670px);
    overflow: hidden;
    background: var(--dark);
  }

  .sos-hero-full__track {
    display: flex;
    height: 100%;
    transition: transform 0.78s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .sos-hero-full__slide {
    position: relative;
    min-width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .sos-hero-full__slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transform: scale(1);
    transition: transform 5.2s ease-out;
    filter: saturate(1.08) contrast(1.05);
  }

  .sos-hero-full__slide--active img {
    transform: scale(1.055);
  }

  .sos-hero-full__scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(90deg, rgba(5, 17, 21, 0.92) 0%, rgba(5, 17, 21, 0.66) 54%, rgba(5, 17, 21, 0.24) 100%),
      linear-gradient(180deg, rgba(5, 17, 21, 0.18) 0%, rgba(5, 17, 21, 0.78) 100%);
    display: flex;
    align-items: center;
  }

  .sos-hero-full__inner {
    width: 100%;
    max-width: min(1380px, 100%);
    margin: 0 auto;
    padding-inline: clamp(18px, 3.5vw, 56px);
    color: #ffffff;
  }

  .sos-hero-full__box {
    max-width: 690px;
  }

  .sos-hero-full__meta {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 16px;
  }

  .sos-hero-full__badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(16, 42, 51, 0.88);
    border: 1px solid rgba(86, 201, 165, 0.45);
    color: #b7f5e1;
    font-size: 0.8rem;
    font-weight: 700;
    backdrop-filter: blur(8px);
  }

  .sos-hero-full__tag {
    padding: 6px 12px;
    border-radius: 999px;
    background: var(--grad);
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 700;
  }

  .sos-hero-full__metric {
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: #e9fbf7;
    font-size: 0.76rem;
    font-weight: 600;
  }

  .sos-hero-full h1,
  .sos-hero-full .sos-hero-full__heading {
    font-size: clamp(2.1rem, 4.6vw, 3.55rem);
    line-height: 1.07;
    letter-spacing: -0.035em;
    margin-bottom: 14px;
    color: #ffffff;
  }

  .sos-hero-full h1 span,
  .sos-hero-full .sos-hero-full__heading span {
    background: linear-gradient(135deg, #6ee2be 0%, #99f3dc 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-hero-full p {
    font-size: clamp(0.98rem, 1.3vw, 1.12rem);
    color: rgba(235, 248, 246, 0.92);
    margin-bottom: 20px;
    max-width: 58ch;
  }

  .sos-hero-full__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }

  .sos-hero-full__chip {
    padding: 6px 12px;
    border-radius: 9px;
    font-size: 0.78rem;
    font-weight: 700;
    color: #e6fbf6;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.22);
    backdrop-filter: blur(6px);
  }

  .sos-hero-full__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .sos-hero-full__controls {
    position: absolute;
    left: 50%;
    bottom: 20px;
    transform: translateX(-50%);
    z-index: 4;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border-radius: 999px;
    background: rgba(7, 19, 23, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(8px);
  }

  .sos-hero-full__tab {
    position: relative;
    overflow: hidden;
    border: none;
    border-radius: 999px;
    padding: 6px 14px;
    font-size: 0.75rem;
    font-weight: 700;
    color: rgba(238, 248, 246, 0.74);
    background: rgba(255, 255, 255, 0.08);
    cursor: pointer;
    transition: color 0.2s ease, background 0.2s ease;
  }

  .sos-hero-full__tab--active {
    color: #ffffff;
    background: rgba(31, 111, 120, 0.78);
  }

  .sos-hero-full__tab-fill {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: 100%;
    background: #56c9a5;
    transform-origin: left center;
    animation: sosSlideFill var(--slide-ms) linear forwards;
  }

  .sos-hero-full--paused .sos-hero-full__tab-fill {
    animation-play-state: paused;
  }

  @keyframes sosSlideFill {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }

  .sos-hero-full__arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 4;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.26);
    background: rgba(7, 19, 23, 0.58);
    color: #ffffff;
    font-size: 1.35rem;
    display: grid;
    place-items: center;
    cursor: pointer;
    backdrop-filter: blur(8px);
    transition: background 0.2s ease;
  }

  .sos-hero-full__arrow:hover {
    background: var(--teal);
  }

  .sos-hero-full__arrow--prev { left: 18px; }
  .sos-hero-full__arrow--next { right: 18px; }

  .sos-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 22px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.93rem;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .sos-btn--primary {
    background: var(--grad);
    color: #ffffff;
    box-shadow: 0 10px 24px rgba(31, 111, 120, 0.28);
  }

  .sos-btn--primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(77, 179, 147, 0.34);
  }

  .sos-btn--ghost {
    background: #ffffff;
    color: var(--ink);
    border-color: var(--line);
  }

  .sos-btn--ghost:hover {
    border-color: var(--teal);
    color: var(--teal);
    background: #f4faf8;
    transform: translateY(-2px);
  }

  .sos-btn--glass {
    background: rgba(255, 255, 255, 0.14);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.32);
    backdrop-filter: blur(8px);
  }

  .sos-btn--glass:hover {
    background: rgba(255, 255, 255, 0.24);
    transform: translateY(-2px);
  }

  .sos-band--tint {
    background: #eaf3f1;
    border-bottom: 1px solid var(--line);
  }

  .sos-band--white {
    background: #ffffff;
    border-bottom: 1px solid rgba(15, 41, 48, 0.08);
  }

  .sos-band--dark {
    background:
      radial-gradient(circle at 15% 15%, rgba(77, 179, 147, 0.16), transparent 42%),
      radial-gradient(circle at 88% 80%, rgba(31, 111, 120, 0.26), transparent 46%),
      linear-gradient(180deg, #0b2229 0%, #07161b 100%);
    color: #eef8f6;
  }

  .sos-counts {
    padding: 34px 0;
  }

  .sos-counts__grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  .sos-count-card {
    position: relative;
    background: #ffffff;
    border: 1px solid var(--line);
    border-top: 3px solid var(--teal);
    border-radius: 18px;
    padding: 20px 22px;
    box-shadow: 0 12px 28px rgba(15, 41, 48, 0.07);
    transition: transform 0.24s ease, box-shadow 0.24s ease;
  }

  .sos-count-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 36px rgba(31, 111, 120, 0.15);
  }

  .sos-count-card--total {
    background: linear-gradient(155deg, #0d2b34 0%, #154550 100%);
    border-color: rgba(86, 201, 165, 0.45);
    border-top-color: #56c9a5;
    color: #ffffff;
  }

  .sos-count-card__label {
    font-size: 0.78rem;
    font-weight: 800;
    color: var(--teal);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .sos-count-card--total .sos-count-card__label {
    color: #7ee8c6;
  }

  .sos-count-card__num {
    margin: 6px 0 4px;
    font-size: clamp(1.8rem, 2.8vw, 2.35rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-count-card--total .sos-count-card__num {
    background: linear-gradient(135deg, #ffffff 0%, #8ef0d1 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-count-card__note {
    font-size: 0.84rem;
    color: var(--muted);
  }

  .sos-count-card--total .sos-count-card__note {
    color: #b7d8de;
  }

  .sos-sec {
    padding: clamp(50px, 6vw, 76px) 0;
  }

  .sos-sec__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 16px;
    margin-bottom: 28px;
  }

  .sos-sec__head h2 {
    font-size: clamp(1.55rem, 3vw, 2.25rem);
    letter-spacing: -0.025em;
    margin-bottom: 6px;
  }

  .sos-sec__head p {
    color: var(--muted);
    max-width: 60ch;
  }

  .sos-band--dark .sos-sec__head p {
    color: #9fc0c7;
  }

  .sos-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 20px;
  }

  .sos-tab {
    padding: 10px 18px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: #ffffff;
    color: var(--muted);
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .sos-tab:hover {
    color: var(--teal);
    border-color: var(--teal);
  }

  .sos-tab--active {
    background: var(--grad);
    color: #ffffff;
    border-color: transparent;
    box-shadow: 0 8px 20px rgba(31, 111, 120, 0.24);
  }

  .sos-role-showcase {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 24px;
    background: #ffffff;
    border: 1px solid var(--line);
    border-left: 4px solid var(--teal);
    border-radius: 22px;
    padding: clamp(22px, 3vw, 32px);
    box-shadow: 0 14px 32px rgba(15, 41, 48, 0.06);
  }

  .sos-role-box {
    background: #eef6f4;
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--line);
  }

  .sos-chip {
    padding: 6px 12px;
    border-radius: 10px;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--teal);
    background: #e2f1ee;
    border: 1px solid rgba(31, 111, 120, 0.2);
  }

  .sos-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .sos-grid-4 {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
  }

  .sos-card {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 18px;
    padding: 24px;
    box-shadow: 0 10px 24px rgba(15, 41, 48, 0.05);
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
  }

  .sos-band--white .sos-card {
    background: #f4f9f8;
  }

  .sos-card:hover {
    transform: translateY(-5px);
    border-color: rgba(31, 111, 120, 0.42);
    box-shadow: 0 18px 36px rgba(31, 111, 120, 0.14);
  }

  .sos-step {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-weight: 800;
    color: #ffffff;
    background: var(--grad);
    margin-bottom: 14px;
    box-shadow: 0 6px 16px rgba(31, 111, 120, 0.22);
  }

  .sos-card h3 {
    font-size: 1.12rem;
    margin-bottom: 8px;
  }

  .sos-card p {
    color: var(--muted);
    font-size: 0.93rem;
  }

  .sos-list {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 11px;
    margin-top: 12px;
    color: var(--ink);
    font-size: 0.94rem;
  }

  .sos-list li::before {
    content: '✓ ';
    color: var(--teal);
    font-weight: 800;
    margin-right: 6px;
  }

  .sos-faq {
    display: grid;
    gap: 12px;
  }

  .sos-faq__item {
    background: #ffffff;
    border: 1px solid var(--line);
    border-left: 4px solid var(--mint);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 6px 18px rgba(15, 41, 48, 0.04);
  }

  .sos-faq__btn {
    width: 100%;
    text-align: left;
    background: transparent;
    border: none;
    padding: 18px 22px;
    font-size: 0.98rem;
    font-weight: 700;
    color: var(--ink);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    cursor: pointer;
  }

  .sos-faq__ans {
    padding: 0 22px 18px;
    color: var(--muted);
    font-size: 0.93rem;
  }

  .sos-cta {
    background: linear-gradient(135deg, rgba(22, 62, 73, 0.95), rgba(12, 34, 42, 0.98));
    border: 1px solid rgba(86, 201, 165, 0.34);
    border-radius: 24px;
    padding: clamp(28px, 4vw, 44px) clamp(22px, 3.5vw, 38px);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    color: #ffffff;
    box-shadow: 0 20px 44px rgba(7, 22, 27, 0.28);
  }

  .sos-cta h2 {
    font-size: clamp(1.5rem, 3vw, 2.15rem);
    margin-bottom: 8px;
    color: #ffffff;
  }

  .sos-cta p {
    color: #b7d8de;
    max-width: 56ch;
  }

  @media (max-width: 1080px) {
    .sos-role-showcase {
      grid-template-columns: 1fr;
    }
    .sos-counts__grid,
    .sos-grid-4 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .sos-grid-3 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .sos-hero-full {
      height: clamp(460px, 66vh, 560px);
    }
    .sos-hero-full__arrow,
    .sos-hero-full__metric {
      display: none;
    }
    .sos-counts__grid,
    .sos-grid-3,
    .sos-grid-4 {
      grid-template-columns: 1fr;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sos-hero-full__track,
    .sos-hero-full__slide img {
      transition: none;
      transform: none;
    }
    .sos-hero-full__tab-fill {
      animation: none;
    }
  }
`;

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeRoleId, setActiveRoleId] = useState('mo');
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [counts, setCounts] = useState({ hospitals: 0, medical: 0, security: 0, total: 0 });
  const countsRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, slideIdx]);

  useEffect(() => {
    const el = countsRef.current;
    if (!el) return;

    const targets = Object.fromEntries(networkStats.map((s) => [s.key, s.value]));

    const runAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const duration = 900;
      const start = performance.now();

      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);

        setCounts({
          hospitals: Math.round((targets.hospitals || 0) * eased),
          medical: Math.round((targets.medical || 0) * eased),
          security: Math.round((targets.security || 0) * eased),
          total: Math.round((targets.total || 0) * eased)
        });

        if (t < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) runAnimation();
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeRole = staffingRoles.find((r) => r.id === activeRoleId) || staffingRoles[0];
  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % heroSlides.length);

  return (
    <div className="sos-home">
      <style>{homeStyles}</style>

      <section
        className={`sos-hero-full ${paused ? 'sos-hero-full--paused' : ''}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="Shafi SOS full-width showcase"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          className="sos-hero-full__track"
          style={{ transform: `translate3d(-${slideIdx * 100}%, 0, 0)` }}
        >
          {heroSlides.map((slide, idx) => (
            <div
              className={`sos-hero-full__slide ${idx === slideIdx ? 'sos-hero-full__slide--active' : ''}`}
              key={slide.id}
            >
              <img
                src={slide.image}
                alt={slide.title}
                onError={(e) => {
                  if (e.currentTarget.dataset.fallbackApplied) return;
                  e.currentTarget.dataset.fallbackApplied = '1';
                  e.currentTarget.src = slide.fallbackImage;
                  e.currentTarget.style.objectFit = 'contain';
                  e.currentTarget.style.padding = '72px';
                }}
              />
              <div className="sos-hero-full__scrim">
                <div className="sos-hero-full__inner">
                  <div className="sos-hero-full__box">
                    <div className="sos-hero-full__meta">
                      <span className="sos-hero-full__badge">{slide.badge}</span>
                      <span className="sos-hero-full__tag">{slide.tag}</span>
                      <span className="sos-hero-full__metric">{slide.metric}</span>
                    </div>
                    {idx === 0 ? (
                      <h1>
                        {slide.title.includes('&') ? (
                          <>
                            {slide.title.split('&')[0]} &amp; <span>{slide.title.split('&')[1]}</span>
                          </>
                        ) : (
                          slide.title
                        )}
                      </h1>
                    ) : (
                      <h2 className="sos-hero-full__heading">
                        {slide.title.includes('&') ? (
                          <>
                            {slide.title.split('&')[0]} &amp; <span>{slide.title.split('&')[1]}</span>
                          </>
                        ) : (
                          slide.title
                        )}
                      </h2>
                    )}
                    <p>{slide.subtitle}</p>
                    <div className="sos-hero-full__chips">
                      <span className="sos-hero-full__chip">Medical Officers</span>
                      <span className="sos-hero-full__chip">ICU &amp; Ward Nurses</span>
                      <span className="sos-hero-full__chip">Caretakers</span>
                      <span className="sos-hero-full__chip">Security Staff</span>
                    </div>
                    <div className="sos-hero-full__actions">
                      <Link to="/how-it-works" className="sos-btn sos-btn--primary">
                        See How It Works
                      </Link>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sos-btn sos-btn--glass"
                      >
                        Partner With Us
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="sos-hero-full__arrow sos-hero-full__arrow--prev"
          aria-label="Previous hero slide"
          onClick={prevSlide}
        >
          ‹
        </button>
        <button
          type="button"
          className="sos-hero-full__arrow sos-hero-full__arrow--next"
          aria-label="Next hero slide"
          onClick={nextSlide}
        >
          ›
        </button>

        <div className="sos-hero-full__controls" aria-label="Hero slide indicators">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
              aria-pressed={idx === slideIdx}
              className={`sos-hero-full__tab ${idx === slideIdx ? 'sos-hero-full__tab--active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            >
              0{idx + 1}
              {idx === slideIdx && <span className="sos-hero-full__tab-fill" aria-hidden="true" />}
            </button>
          ))}
        </div>

      </section>

      <section className="sos-counts sos-band--tint" ref={countsRef}>
        <div className="wrap sos-counts__grid">
          {networkStats.map((stat) => (
            <div
              key={stat.key}
              className={`sos-count-card ${stat.key === 'total' ? 'sos-count-card--total' : ''}`}
            >
              <div className="sos-count-card__label">{stat.label}</div>
              <div className="sos-count-card__num">
                {counts[stat.key]}
                {stat.suffix}
              </div>
              <div className="sos-count-card__note">{stat.note}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="sos-sec sos-band--white">
        <div className="wrap">
          <div className="sos-sec__head">
            <div>
              <h2>Who You Can Deploy</h2>
              <p>Switch between categories to see how Shafi SOS covers clinical, care, and security needs.</p>
            </div>
          </div>

          <div className="sos-tabs" role="tablist">
            {staffingRoles.map((role) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={role.id === activeRole.id}
                className={`sos-tab ${role.id === activeRole.id ? 'sos-tab--active' : ''}`}
                onClick={() => setActiveRoleId(role.id)}
              >
                {role.tab}
              </button>
            ))}
          </div>

          <div className="sos-role-showcase">
            <div>
              <span className="sos-chip" style={{ marginBottom: '12px', display: 'inline-block' }}>
                {activeRole.tab}
              </span>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '10px' }}>{activeRole.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.98rem', marginBottom: '18px' }}>
                {activeRole.desc}
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sos-btn sos-btn--primary"
              >
                Request {activeRole.tab}
              </a>
            </div>
            <div className="sos-role-box">
              <strong style={{ fontSize: '0.9rem', color: 'var(--teal)' }}>Key Highlights</strong>
              <ul className="sos-list">
                {activeRole.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sos-sec sos-band--tint">
        <div className="wrap">
          <div className="sos-sec__head">
            <div>
              <h2>Built for Care Continuity</h2>
              <p>Clear workflows for hospitals, medical users, security teams, and administrators.</p>
            </div>
            <Link to="/about" className="sos-btn sos-btn--ghost">
              About Platform
            </Link>
          </div>
          <div className="sos-grid-3">
            {pillars.map((item) => (
              <article className="sos-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sos-sec sos-band--white">
        <div className="wrap">
          <div className="sos-sec__head">
            <div>
              <h2>How It Works</h2>
              <p>From urgent requirement to confirmed duty in three straightforward steps.</p>
            </div>
            <Link to="/how-it-works" className="sos-btn sos-btn--ghost">
              Full Workflow
            </Link>
          </div>
          <div className="sos-grid-3">
            {steps.map((item) => (
              <article className="sos-card" key={item.step}>
                <div className="sos-step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sos-sec sos-band--tint">
        <div className="wrap">
          <div className="sos-sec__head">
            <div>
              <h2>Where Shafi SOS Helps Most</h2>
              <p>Adaptable staffing coordination across critical hospital and safety units.</p>
            </div>
          </div>
          <div className="sos-grid-3">
            {departments.map((dept) => (
              <article className="sos-card" key={dept.title}>
                <h3>{dept.title}</h3>
                <p>{dept.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sos-sec sos-band--dark">
        <div className="wrap">
          <div className="sos-sec__head">
            <div>
              <h2>Founding Team</h2>
              <p>The four co-founders building, scaling, and operating Shafi SOS.</p>
            </div>
            <Link to="/team" className="sos-btn sos-btn--glass">
              View All
            </Link>
          </div>
          <div className="sos-grid-4">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="sos-sec sos-band--tint">
        <div className="wrap">
          <div className="sos-sec__head">
            <div>
              <h2>Frequently Asked Questions</h2>
              <p>Quick answers for hospitals, clinicians, caretakers, and security partners.</p>
            </div>
          </div>
          <div className="sos-faq">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="sos-faq__item" key={item.q}>
                  <button
                    type="button"
                    className="sos-faq__btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <div className="sos-faq__ans">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sos-sec sos-band--white">
        <div className="wrap">
          <div className="sos-cta">
            <div>
              <h2>Need urgent MO, nursing, caretaker, or security support?</h2>
              <p>Connect directly with our founders on WhatsApp for hospital onboarding or team registration.</p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="sos-btn sos-btn--primary">
                Message on WhatsApp
              </a>
              <Link to="/contact" className="sos-btn sos-btn--ghost">
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}