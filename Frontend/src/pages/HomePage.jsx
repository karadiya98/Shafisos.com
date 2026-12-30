import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { pillars, steps } from '../data/platform';
import { WHATSAPP_URL } from '../data/navigation';
import { teamMembers } from '../data/team';
import TeamCard from '../components/TeamCard';

const networkStats = [
  { key: 'hospitals', label: 'Partner Hospitals', value: 48, suffix: '+', note: 'Multi-bed & emergency units' },
  { key: 'medical', label: 'Medical Users', value: 620, suffix: '+', note: 'MOs, nurses & caretakers' },
  { key: 'security', label: 'Security Staff', value: 145, suffix: '+', note: 'Trained ward & gate guards' },
  { key: 'total', label: 'Total Network', value: 813, suffix: '+', note: 'Verified active workforce' }
];

const staffingRoles = [
  {
    id: 'mo',
    tab: 'Medical Officers',
    title: 'Verified Medical Officers (MOs)',
    desc: 'Immediate duty coverage for casualty, night wards, triage, and emergency stabilization.',
    points: [
      'MBBS / duty-ready clinical profiles with verification',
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
    --ink: #0f2930;
    --muted: #47626b;
    --soft: #f4f9f8;
    --line: rgba(31, 111, 120, 0.14);
    --grad: linear-gradient(135deg, #1f6f78 0%, #4db393 100%);
    background: #ffffff;
    color: var(--ink);
  }

  .sos-home .wrap {
    width: min(1240px, 94%);
    margin: 0 auto;
  }

  .sos-hero {
    position: relative;
    padding: 74px 0 64px;
    overflow: hidden;
    background:
      radial-gradient(circle at 86% 16%, rgba(77, 179, 147, 0.18), transparent 45%),
      radial-gradient(circle at 12% 14%, rgba(31, 111, 120, 0.12), transparent 44%),
      linear-gradient(180deg, #f8fcfb 0%, #ffffff 72%);
  }

  .sos-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(31, 111, 120, 0.12) 1px, transparent 1px);
    background-size: 24px 24px;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.45), transparent 85%);
    pointer-events: none;
  }

  .sos-hero__grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.22fr 0.88fr;
    gap: 34px;
    align-items: center;
  }

  .sos-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    background: #ffffff;
    border: 1px solid var(--line);
    color: var(--teal);
    font-size: 0.82rem;
    font-weight: 700;
    margin-bottom: 18px;
    box-shadow: 0 6px 18px rgba(31, 111, 120, 0.08);
  }

  .sos-pill__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--mint);
    box-shadow: 0 0 0 4px rgba(77, 179, 147, 0.22);
  }

  .sos-hero h1 {
    font-size: clamp(2.1rem, 4.4vw, 3.3rem);
    line-height: 1.1;
    letter-spacing: -0.035em;
    margin-bottom: 18px;
  }

  .sos-hero h1 span {
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-hero__lead {
    font-size: 1.04rem;
    color: var(--muted);
    max-width: 620px;
    margin-bottom: 24px;
  }

  .sos-role-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 26px;
  }

  .sos-chip {
    padding: 6px 12px;
    border-radius: 10px;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--teal);
    background: rgba(31, 111, 120, 0.07);
    border: 1px solid rgba(31, 111, 120, 0.16);
  }

  .sos-hero__actions {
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
    font-size: 0.93rem;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .sos-btn--primary {
    background: var(--grad);
    color: #ffffff;
    box-shadow: 0 10px 24px rgba(31, 111, 120, 0.22);
  }

  .sos-btn--primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(31, 111, 120, 0.3);
  }

  .sos-btn--ghost {
    background: #ffffff;
    color: var(--ink);
    border-color: var(--line);
  }

  .sos-btn--ghost:hover {
    border-color: var(--teal);
    color: var(--teal);
    background: var(--soft);
    transform: translateY(-2px);
  }

  .sos-panel {
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid var(--line);
    border-radius: 24px;
    padding: 26px;
    box-shadow: 0 18px 42px rgba(15, 41, 48, 0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .sos-panel:hover {
    transform: translateY(-4px);
    box-shadow: 0 24px 50px rgba(31, 111, 120, 0.14);
  }

  .sos-panel__top {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 14px;
  }

  .sos-panel__top img {
    width: 56px;
    height: 56px;
    object-fit: contain;
  }

  .sos-roster-preview {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-top: 16px;
  }

  .sos-roster-tile {
    background: var(--soft);
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 12px 14px;
  }

  .sos-roster-tile strong {
    display: block;
    font-size: 0.92rem;
    color: var(--ink);
  }

  .sos-roster-tile span {
    font-size: 0.78rem;
    color: var(--muted);
  }

  .sos-counts {
    position: relative;
    margin-top: -12px;
    padding: 0 0 28px;
  }

  .sos-counts__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .sos-count-card {
    position: relative;
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 22px;
    box-shadow: 0 12px 30px rgba(15, 41, 48, 0.06);
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
  }

  .sos-count-card:hover {
    transform: translateY(-5px);
    border-color: rgba(31, 111, 120, 0.36);
    box-shadow: 0 20px 38px rgba(31, 111, 120, 0.12);
  }

  .sos-count-card--total {
    background: linear-gradient(155deg, #ffffff 0%, #eaf7f3 100%);
    border-color: rgba(31, 111, 120, 0.34);
  }

  .sos-count-card__label {
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--teal);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .sos-count-card__num {
    margin: 8px 0 4px;
    font-size: clamp(1.8rem, 3vw, 2.35rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-count-card__note {
    font-size: 0.84rem;
    color: var(--muted);
  }

  .sos-sec {
    padding: 74px 0;
  }

  .sos-sec--soft {
    background: var(--soft);
  }

  .sos-sec__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 16px;
    margin-bottom: 34px;
  }

  .sos-sec__head h2 {
    font-size: clamp(1.6rem, 3vw, 2.25rem);
    letter-spacing: -0.025em;
    margin-bottom: 6px;
  }

  .sos-sec__head p {
    color: var(--muted);
    max-width: 600px;
  }

  .sos-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 22px;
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
    box-shadow: 0 8px 20px rgba(31, 111, 120, 0.22);
  }

  .sos-role-showcase {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 24px;
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 24px;
    padding: 30px;
    box-shadow: 0 12px 30px rgba(15, 41, 48, 0.05);
  }

  .sos-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
  }

  .sos-grid-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }

  .sos-card {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 18px;
    padding: 26px;
    box-shadow: 0 8px 24px rgba(15, 41, 48, 0.04);
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
  }

  .sos-card:hover {
    transform: translateY(-6px);
    border-color: rgba(31, 111, 120, 0.36);
    box-shadow: 0 18px 36px rgba(31, 111, 120, 0.12);
  }

  .sos-step {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-weight: 800;
    color: var(--teal);
    background: var(--soft);
    border: 1px solid var(--line);
    margin-bottom: 14px;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .sos-card:hover .sos-step {
    background: var(--grad);
    color: #ffffff;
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
    display: grid;
    gap: 12px;
    margin-top: 14px;
    color: var(--muted);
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
    border-radius: 16px;
    overflow: hidden;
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
    cursor: pointer;
  }

  .sos-faq__ans {
    padding: 0 22px 18px;
    color: var(--muted);
    font-size: 0.93rem;
  }

  .sos-cta {
    background: linear-gradient(135deg, rgba(31, 111, 120, 0.08), rgba(77, 179, 147, 0.16));
    border: 1px solid var(--line);
    border-radius: 26px;
    padding: 46px 32px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .sos-cta h2 {
    font-size: clamp(1.55rem, 3vw, 2.2rem);
    margin-bottom: 8px;
  }

  .sos-cta p {
    color: var(--muted);
    max-width: 560px;
  }

  @media (max-width: 1080px) {
    .sos-hero__grid,
    .sos-counts__grid,
    .sos-grid-4,
    .sos-role-showcase {
      grid-template-columns: repeat(2, 1fr);
    }
    .sos-grid-3 {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .sos-hero__grid,
    .sos-counts__grid,
    .sos-grid-4,
    .sos-role-showcase,
    .sos-roster-preview {
      grid-template-columns: 1fr;
    }
    .sos-hero {
      padding: 48px 0 36px;
    }
    .sos-sec {
      padding: 54px 0;
    }
    .sos-role-showcase {
      padding: 20px;
    }
  }
`;

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeRoleId, setActiveRoleId] = useState('mo');
  const [counts, setCounts] = useState({ hospitals: 0, medical: 0, security: 0, total: 0 });
  const countsRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = countsRef.current;
    if (!el) return;

    const runAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const duration = 900;
      const start = performance.now();

      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);

        setCounts({
          hospitals: Math.round(48 * eased),
          medical: Math.round(620 * eased),
          security: Math.round(145 * eased),
          total: Math.round(813 * eased)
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

  return (
    <div className="sos-home">
      <style>{homeStyles}</style>

      <section className="sos-hero">
        <div className="wrap sos-hero__grid">
          <div>
            <span className="sos-pill">
              <span className="sos-pill__dot" />
              Urgent Healthcare &amp; Security Staffing
            </span>
            <h1>
              On-Demand MOs, Nurses, Caretakers &amp; <span>Security</span>
            </h1>
            <p className="sos-hero__lead">
              Shafi SOS helps hospitals close sudden duty gaps with verified Medical Officers, nurses, patient caretakers, and trained security staff—all in one coordinated network.
            </p>

            <div className="sos-role-chips">
              <span className="sos-chip">Medical Officers</span>
              <span className="sos-chip">Nurses</span>
              <span className="sos-chip">Caretakers</span>
              <span className="sos-chip">Security Staff</span>
            </div>

            <div className="sos-hero__actions">
              <Link to="/how-it-works" className="sos-btn sos-btn--primary">
                See How It Works
              </Link>
              <Link to="/team" className="sos-btn sos-btn--ghost">
                Meet the 4 Founders
              </Link>
            </div>
          </div>

          <div className="sos-panel">
            <div className="sos-panel__top">
              <img
                src="/images/logo.png"
                alt="Shafi SOS Emblem"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div>
                <h3>Shafi SOS Dispatch</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
                  Clinical + bedside + perimeter readiness
                </p>
              </div>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
              Built for emergency rooms, night wards, and hospital admins who need verified hands without manual calling chaos.
            </p>
            <div className="sos-roster-preview">
              <div className="sos-roster-tile">
                <strong>MO &amp; Nursing</strong>
                <span>ICU, ER &amp; ward shifts</span>
              </div>
              <div className="sos-roster-tile">
                <strong>Caretakers</strong>
                <span>Bedside &amp; recovery care</span>
              </div>
              <div className="sos-roster-tile">
                <strong>Security</strong>
                <span>Gate, ER &amp; night patrol</span>
              </div>
              <div className="sos-roster-tile">
                <strong>4 Founders</strong>
                <span>Tech, ops &amp; verification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sos-counts" ref={countsRef}>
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

      <section className="sos-sec sos-sec--soft">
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
              <p style={{ color: 'var(--muted)', fontSize: '0.98rem' }}>{activeRole.desc}</p>
            </div>
            <div style={{ background: 'var(--soft)', borderRadius: '18px', padding: '20px', border: '1px solid var(--line)' }}>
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

      <section className="sos-sec">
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

      <section className="sos-sec sos-sec--soft">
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

      <section className="sos-sec">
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

      <section className="sos-sec sos-sec--soft">
        <div className="wrap">
          <div className="sos-sec__head">
            <div>
              <h2>Founding Team</h2>
              <p>The four co-founders building, scaling, and operating Shafi SOS.</p>
            </div>
            <Link to="/team" className="sos-btn sos-btn--ghost">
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

      <section className="sos-sec">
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

      <section className="sos-sec sos-sec--soft">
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