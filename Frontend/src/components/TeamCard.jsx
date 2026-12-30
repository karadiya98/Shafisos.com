export default function TeamCard({ member }) {
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    member.name
  )}&background=f5f9f8&color=1f6f78&size=160`;

  return (
    <article className="card team-card">
      <div className="avatar-wrap">
        <img
          src={member.image}
          alt={member.name}
          className="avatar"
          onError={(e) => {
            e.currentTarget.src = fallback;
          }}
        />
      </div>
      <h3>{member.name}</h3>
      <span className="role-pill">{member.role}</span>
      <p>{member.bio}</p>
    </article>
  );
}