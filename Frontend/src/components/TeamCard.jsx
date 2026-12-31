import { useState } from 'react';

const cardStyles = `
  .sos-team-card {
    background: #ffffff;
    color: #0f2930;
    border: 1px solid rgba(31, 111, 120, 0.18);
    border-top: 3px solid #4db393;
    border-radius: 20px;
    padding: 24px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
    box-shadow: 0 14px 32px rgba(7, 22, 27, 0.22);
    transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
  }

  .sos-team-card:hover {
    transform: translateY(-5px);
    border-color: rgba(77, 179, 147, 0.55);
    box-shadow: 0 20px 40px rgba(7, 22, 27, 0.34);
  }

  .sos-team-card__avatar-wrap {
    width: 92px;
    height: 92px;
    border-radius: 50%;
    padding: 3px;
    background: linear-gradient(135deg, #1f6f78 0%, #4db393 100%);
    box-shadow: 0 8px 20px rgba(31, 111, 120, 0.22);
    margin-bottom: 4px;
    flex-shrink: 0;
  }

  .sos-team-card__avatar {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    object-position: center top;
    background: #f5f9f8;
    display: block;
  }

  .sos-team-card__initials {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: #f5f9f8;
    color: #1f6f78;
    font-weight: 800;
    font-size: 1.35rem;
    display: grid;
    place-items: center;
  }

  .sos-team-card__name {
    margin: 0;
    font-size: 1rem;
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -0.015em;
    color: #0f2930;
    overflow-wrap: anywhere;
  }

  .sos-team-card__role {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 6px 12px;
    border-radius: 999px;
    background: #eaf5f2;
    border: 1px solid rgba(31, 111, 120, 0.2);
    color: #1f6f78;
    font-size: 0.78rem;
    font-weight: 700;
    line-height: 1.25;
  }

  .sos-team-card__bio {
    margin: 2px 0 0;
    font-size: 0.88rem;
    line-height: 1.55;
    color: #47626b;
  }
`;

function getInitials(name = '') {
  const parts = name
    .replace(/^dr\.?\s+/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return 'SOS';
  return parts
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export default function TeamCard({ member }) {
  const [stage, setStage] = useState('photo'); // 'photo' -> 'avatar' -> 'initials'

  const avatarFallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    member.name
  )}&background=f5f9f8&color=1f6f78&size=160`;

  const src = stage === 'photo' ? member.image : avatarFallback;

  const handleError = () => {
    setStage((prev) => (prev === 'photo' ? 'avatar' : 'initials'));
  };

  return (
    <>
      <style>{cardStyles}</style>
      <article className="card team-card sos-team-card">
        <div className="avatar-wrap sos-team-card__avatar-wrap">
          {stage !== 'initials' ? (
            <img
              src={src}
              alt={member.name}
              className="avatar sos-team-card__avatar"
              loading="lazy"
              decoding="async"
              onError={handleError}
            />
          ) : (
            <span className="sos-team-card__initials" aria-label={member.name}>
              {getInitials(member.name)}
            </span>
          )}
        </div>

        <h3 className="sos-team-card__name">{member.name}</h3>
        <span className="role-pill sos-team-card__role">{member.role}</span>
        <p className="sos-team-card__bio">{member.bio}</p>
      </article>
    </>
  );
}