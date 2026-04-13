/* Template 1: Minimal Swiss — clean editorial, hairline rules, generous whitespace */
export function Template1({ data }) {
  const { personal: p, experiences, educations, skills, projects, certifications, accentColor } = data;
  const ac   = accentColor || "#6366f1";
  const name = `${p.firstName || "Your"} ${p.lastName || "Name"}`;

  return (
    <div style={{ fontFamily:"'Sora',sans-serif", padding:"52px 58px", minHeight:1122, background:"#fff" }}>
      {/* HEADER */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:10 }}>
        <div>
          <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"2.8rem", fontWeight:700, color:"#09090b", lineHeight:1, letterSpacing:"-1.5px" }}>{name}</div>
          <div style={{ fontSize:"0.78rem", color:"#71717a", letterSpacing:"3.5px", textTransform:"uppercase", marginTop:7, fontWeight:600 }}>{p.jobTitle || "Your Title"}</div>
        </div>
        <div style={{ textAlign:"right", fontSize:"0.7rem", color:"#71717a", lineHeight:2 }}>
          {p.email    && <div>{p.email}</div>}
          {p.phone    && <div>{p.phone}</div>}
          {p.city     && <div>{p.city}</div>}
          {p.website  && <div>{p.website}</div>}
        </div>
      </div>
      <div style={{ height:2, background:"#09090b", marginBottom:3 }} />
      <div style={{ height:"0.5px", background:"#d4d4d8", marginBottom:24 }} />

      {/* Links */}
      {(p.linkedin || p.github) && (
        <div style={{ display:"flex", gap:20, marginBottom:24, fontSize:"0.7rem", color:"#52525b" }}>
          {p.linkedin && <span>↗ {p.linkedin}</span>}
          {p.github   && <span>↗ {p.github}</span>}
        </div>
      )}

      {/* SUMMARY */}
      {p.summary && (
        <MinSec title="About">
          <p style={{ fontSize:"0.82rem", lineHeight:1.82, color:"#3f3f46", maxWidth:540 }}>{p.summary}</p>
        </MinSec>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"1fr 195px", gap:44 }}>
        <div>
          {experiences.length > 0 && (
            <MinSec title="Experience">
              {experiences.map((e) => (
                <div key={e.id} style={{ marginBottom:16 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline" }}>
                    <div style={{ fontWeight:700, fontSize:"0.87rem", color:"#09090b" }}>{e.title}</div>
                    <div style={{ fontSize:"0.67rem", color:"#a1a1aa" }}>{e.period}</div>
                  </div>
                  <div style={{ fontSize:"0.73rem", color:"#71717a", marginTop:2, marginBottom:5, fontStyle:"italic" }}>{e.company}{e.location ? ` — ${e.location}` : ""}</div>
                  {e.desc && <div style={{ fontSize:"0.74rem", color:"#52525b", lineHeight:1.7 }}>{e.desc}</div>}
                </div>
              ))}
            </MinSec>
          )}

          {projects.length > 0 && (
            <MinSec title="Projects">
              {projects.map((pr) => (
                <div key={pr.id} style={{ marginBottom:14 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline" }}>
                    <div style={{ fontWeight:700, fontSize:"0.84rem", color:"#09090b" }}>{pr.name}</div>
                    {pr.link && <div style={{ fontSize:"0.65rem", color:ac }}>{pr.link}</div>}
                  </div>
                  {pr.tech && <div style={{ fontSize:"0.67rem", color:"#a1a1aa", marginTop:2, letterSpacing:"0.5px" }}>{pr.tech}</div>}
                  {pr.desc && <div style={{ fontSize:"0.73rem", color:"#52525b", lineHeight:1.65, marginTop:3 }}>{pr.desc}</div>}
                </div>
              ))}
            </MinSec>
          )}

          {educations.length > 0 && (
            <MinSec title="Education">
              {educations.map((e) => (
                <div key={e.id} style={{ marginBottom:12 }}>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <div style={{ fontWeight:700, fontSize:"0.85rem", color:"#09090b" }}>{e.degree}</div>
                    <div style={{ fontSize:"0.67rem", color:"#a1a1aa" }}>{e.period}</div>
                  </div>
                  <div style={{ fontSize:"0.72rem", color:"#71717a", marginTop:2 }}>{e.school}{e.gpa ? ` — ${e.gpa}` : ""}</div>
                </div>
              ))}
            </MinSec>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div>
          {skills.length > 0 && (
            <MinSec title="Skills">
              {skills.map((s) => (
                <div key={s} style={{ fontSize:"0.74rem", color:"#3f3f46", padding:"4px 0", borderBottom:"0.5px solid #f4f4f5" }}>{s}</div>
              ))}
            </MinSec>
          )}

          {certifications.length > 0 && (
            <MinSec title="Certifications">
              {certifications.map((c) => (
                <div key={c.id} style={{ marginBottom:8 }}>
                  <div style={{ fontSize:"0.74rem", fontWeight:700, color:"#09090b" }}>{c.name}</div>
                  <div style={{ fontSize:"0.67rem", color:"#71717a" }}>{c.issuer}{c.date ? ` · ${c.date}` : ""}</div>
                </div>
              ))}
            </MinSec>
          )}
        </div>
      </div>
    </div>
  );
}

function MinSec({ title, children }) {
  return (
    <div style={{ marginBottom:26 }}>
      <div style={{ fontSize:"0.57rem", letterSpacing:"4px", textTransform:"uppercase", color:"#a1a1aa", fontWeight:700, marginBottom:12, paddingBottom:5, borderBottom:"0.5px solid #e4e4e7" }}>{title}</div>
      {children}
    </div>
  );
}
