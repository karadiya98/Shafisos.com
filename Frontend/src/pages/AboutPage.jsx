import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { WHATSAPP_URL } from '../data/navigation';

const aboutStyles = `
  .sos-about {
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

  .sos-about .wrap {
    width: min(1240px, 94%);
    margin: 0 auto;
  }

  .sos-about__sec {
    padding: 72px 0;
  }

  .sos-about__sec--soft {
    background: var(--soft);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .sos-about__head {
    max-width: 700px;
    margin-bottom: 36px;
  }

  .sos-about__tag {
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

  .sos-about__head h2 {
    font-size: clamp(1.6rem, 3vw, 2.25rem);
    letter-spacing: -0.025em;
    margin-bottom: 10px;
  }

  .sos-about__head p {
    color: var(--muted);
    font-size: 0.98rem;
  }

  .sos-story {
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 28px;
    align-items: center;
  }

  .sos-story__card {
    background: var(--soft);
    border: 1px solid var(--line);
    border-radius: 22px;
    padding: 26px;
    display: grid;
    gap: 14px;
  }

  .sos-story__stat {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 16px 18px;
  }

  .sos-story__stat strong {
    display: block;
    font-size: 1.35rem;
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .sos-story__stat span {
    font-size: 0.85rem;
    color: var(--muted);
  }

  .sos-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
  }

  .sos-grid-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }

  .sos-card {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 26px;
    box-shadow: 0 10px 26px rgba(15, 41, 48, 0.04);
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
  }

  .sos-card:hover {
    transform: translateY(-5px);
    border-color: rgba(31, 111, 120, 0.34);
    box-shadow: 0 18px 36px rgba(31, 111, 120, 0.12);
  }

  .sos-card__badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 5px 11px;
    border-radius: 10px;
    background: var(--soft);
    border: 1px solid var(--line);
    color: var(--teal);
    font-size: 0.78rem;
    font-weight: 800;
    margin-bottom: 14px;
  }

  .sos-card h3 {
    font-size: 1.16rem;
    margin-bottom: 10px;
  }

  .sos-card p {
    color: var(--muted);
    font-size: 0.92rem;
    margin-bottom: 12px;
  }

  .sos-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 9px;
    color: var(--muted);
    font-size: 0.9rem;
  }

  .sos-list li::before {
    content: '✓';
    color: var(--teal);
    font-weight: 800;
    margin-right: 8px;
  }

  .sos-step-num {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-weight: 800;
    color: #ffffff;
    background: var(--grad);
    margin-bottom: 14px;
  }

  .sos-sub-box {
    background: linear-gradient(135deg, rgba(31, 111, 120, 0.06), rgba(77, 179, 147, 0.12));
    border: 1px solid rgba(31, 111, 120, 0.24);
    border-radius: 24px;
    padding: 36px 32px;
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 28px;
    align-items: center;
  }

  .sos-sub-card {
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 18px;
    padding: 24px;
    box-shadow: 0 12px 28px rgba(15, 41, 48, 0.05);
  }

  .sos-about__cta {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 24px;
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

  @media (max-width: 980px) {
    .sos-story,
    .sos-sub-box,
    .sos-grid-3 {
      grid-template-columns: 1fr;
    }
    .sos-grid-4 {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 600px) {
    .sos-about__sec {
      padding: 52px 0;
    }
    .sos-grid-4 {
      grid-template-columns: 1fr;
    }
    .sos-sub-box {
      padding: 24px 20px;
    }
  }
`;

const ecosystemRoles = [
  {
    badge: 'Hospital Panel',
    title: 'Web Dashboard for Hospitals',
    desc: 'Designed for hospital administrators and ward managers to raise urgent or scheduled staffing requests without chaotic phone calls.',
    points: [
      'Register hospital profile and submit verification details',
      'Post duty requirements for MOs, nurses, caretakers & security',
      'Track request status, confirmations, and shift rosters live',
      'Manage active subscription plan and branch access'
    ]
  },
  {
    badge: 'Admin Panel',
    title: 'Central Control & Verification',
    desc: 'Operated by the Shafi SOS team to maintain trust, compliance, and platform quality across every hospital and worker.',
    points: [
      'Review and approve/reject newly registered hospitals',
      'Verify medical credentials, ID proofs, and guard documents',
      'Monitor active duty requests, shifts, and escalations',
      'Manage hospital subscriptions, plans, and renewals'
    ]
  },
  {
    badge: 'Mobile App',
    title: 'On-the-Go App for Workforce',
    desc: 'Built for Medical Officers, nurses, caretakers, and security personnel to receive alerts and accept verified shifts fast.',
    points: [
      'Create profile and upload documents for quick approval',
      'Get instant notifications for nearby urgent hospital duties',
      'Accept or decline shifts with clear timing and terms',
      'Track upcoming duties, attendance, and shift history'
    ]
  }
];

const approvalSteps = [
  {
    step: '01',
    title: 'Hospital Registration',
    desc: 'Hospital signs up through the Hospital Panel and submits basic facility and contact details.'
  },
  {
    step: '02',
    title: 'Admin Review',
    desc: 'Our Admin team verifies hospital authenticity, location, and administrative credentials.'
  },
  {
    step: '03',
    title: 'Subscription Activation',
    desc: 'Once approved, the hospital activates a suitable subscription plan to unlock shift posting.'
  },
  {
    step: '04',
    title: 'Instant Duty Posting',
    desc: 'Approved hospitals can immediately request MOs, nurses, caretakers, and security staff.'
  }
];

export default function AboutPage() {
  return (
    <div className="sos-about">
      <style>{aboutStyles}</style>

      <PageHero
        badge="About Shafi SOS"
        title="Solving Urgent Healthcare Staffing Gaps"
        subtitle="Built to replace scattered manual coordination with a verified, subscription-based web and mobile ecosystem."
      />

      <section className="sos-about__sec">
        <div className="wrap sos-story">
          <div>
            <span className="sos-about__tag">Our Story</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '14px', letterSpacing: '-0.025em' }}>
              Started in 2026 to Make Emergency Staffing Reliable
            </h2>
            <p style={{ color: 'var(--muted)', marginBottom: '14px', fontSize: '0.98rem' }}>
              Hospitals often face sudden night-shift gaps, emergency room surges, or urgent caretaker and security needs. Relying on unverified contacts and endless phone calls wastes critical minutes.
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.98rem' }}>
              Shafi SOS was launched in 2026 by our 4 co-founders to bring structure, verification, and speed to healthcare staffing—connecting approved hospitals directly with duty-ready Medical Officers, nurses, caretakers, and security personnel.
            </p>
          </div>

          <div className="sos-story__card">
            <div className="sos-story__stat">
              <strong>2026</strong>
              <span>Founded &amp; launched for modern hospital staffing</span>
            </div>
            <div className="sos-story__stat">
              <strong>3 Connected Platforms</strong>
              <span>Hospital Panel + Admin Panel + Workforce Mobile App</span>
            </div>
            <div className="sos-story__stat">
              <strong>4 Co-Founders</strong>
              <span>Driving product, verification, tech &amp; partnerships</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sos-about__sec sos-about__sec--soft">
        <div className="wrap">
          <div className="sos-about__head">
            <span className="sos-about__tag">Platform Ecosystem</span>
            <h2>How Hospital Panel, Admin Panel &amp; App Work Together</h2>
            <p>
              Each part of Shafi SOS has a clear responsibility so every shift request stays verified, trackable, and fast.
            </p>
          </div>

          <div className="sos-grid-3">
            {ecosystemRoles.map((role) => (
              <article className="sos-card" key={role.badge}>
                <span className="sos-card__badge">{role.badge}</span>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                <ul className="sos-list">
                  {role.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sos-about__sec">
        <div className="wrap">
          <div className="sos-about__head">
            <span className="sos-about__tag">Verification Flow</span>
            <h2>How Admin Approves Hospitals</h2>
            <p>
              Every hospital is verified before going live so our Medical Officers, nurses, caretakers, and security staff only accept genuine duties.
            </p>
          </div>

          <div className="sos-grid-4">
            {approvalSteps.map((item) => (
              <article className="sos-card" key={item.step}>
                <div className="sos-step-num">{item.step}</div>
                <h3>{item.title}</h3>
                <p style={{ marginBottom: 0 }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sos-about__sec sos-about__sec--soft">
        <div className="wrap">
          <div className="sos-sub-box">
            <div>
              <span className="sos-about__tag">Business Model</span>
              <h2 style={{ fontSize: 'clamp(1.55rem, 3vw, 2.15rem)', marginBottom: '12px', letterSpacing: '-0.025em' }}>
                Simple Subscription-Based Platform
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.96rem', marginBottom: '10px' }}>
                Shafi SOS operates on a transparent subscription model for approved hospitals. Instead of unpredictable last-minute commissions, hospitals get structured access to our verified staffing network throughout their active plan.
              </p>
              <div className="sos-about__cta">
                <Link to="/contact" className="sos-btn sos-btn--primary">
                  Partner With Us
                </Link>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="sos-btn sos-btn--outline">
                  Talk to Founders
                </a>
              </div>
            </div>

            <div className="sos-sub-card">
              <h3 style={{ marginBottom: '12px', fontSize: '1.08rem' }}>Included with Hospital Subscription</h3>
              <ul className="sos-list">
                <li>Dedicated Hospital Panel access</li>
                <li>Urgent requests for MO, Nurse, Caretaker &amp; Security</li>
                <li>Admin-verified workforce profiles only</li>
                <li>Centralized shift tracking &amp; support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}