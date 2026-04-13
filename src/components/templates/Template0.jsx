/* Template 0: Executive — Navy sidebar, custom accent, serif display */
export function Template0({ data }) {
  const { personal: p, experiences, educations, skills, projects, certifications, accentColor } = data;
  const ac = accentColor || "#6366f1";
  const name = `${p.firstName || "Your"} ${p.lastName || "Name"}`;
  const ini  = `${(p.firstName||"Y")[0]}${(p.lastName||"N")[0]}`.toUpperCase();

  return (
    <div style={{ display:"flex", minHeight:1122, fontFamily:"'Sora',sans-serif" }}>
      {/* SIDEBAR */}
      <div style={{ width:230, background:"#0f172a", flexShrink:0, padding:"36px 20px", display:"flex", flexDirection:"column" }}>
        <div style={{ width:82, height:82, borderRadius:"50%", background:`linear-gradient(135deg,${ac},${ac}99)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.8rem", fontFamily:"'DM Serif Display',serif", color:"#fff", fontWeight:700, margin:"0 auto 14px", border:`3px solid ${ac}44` }}>{ini}</div>
        <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.1rem", color:"#f1f5f9", textAlign:"center", lineHeight:1.25, marginBottom:3 }}>{name}</div>
        <div style={{ fontSize:"0.62rem", color:ac, textAlign:"center", letterSpacing:"2px", textTransform:"uppercase", marginBottom:24, fontWeight:600 }}>{p.jobTitle || "Your Title"}</div>

        <SideBlock title="Contact" ac={ac}>
          {p.email    && <CI icon="✉" text={p.email} />}
          {p.phone    && <CI icon="☎" text={p.phone} />}
          {p.city     && <CI icon="◎" text={p.city} />}
          {p.website  && <CI icon="⌖" text={p.website} />}
          {p.linkedin && <CI icon="in" text={p.linkedin} />}
          {p.github   && <CI icon="⌥" text={p.github} />}
        </SideBlock>

        {skills.length > 0 && (
          <SideBlock title="Skills" ac={ac}>
            {skills.map((s) => (
              <div key={s} style={{ marginBottom:7 }}>
                <div style={{ fontSize:"0.68rem", color:"#cbd5e1", marginBottom:3 }}>{s}</div>
                <div style={{ height:2, background:"#1e293b", borderRadius:1 }}>
                  <div style={{ height:"100%", width:`${58+(s.charCodeAt(0)*11%38)}%`, background:`linear-gradient(90deg,${ac},${ac}88)`, borderRadius:1 }} />
                </div>
              </div>
            ))}
          </SideBlock>
        )}

        {certifications.length > 0 && (
          <SideBlock title="Certifications" ac={ac}>
            {certifications.map((c) => (
              <div key={c.id} style={{ marginBottom:8 }}>
                <div style={{ fontSize:"0.68rem", color:"#e2e8f0", fontWeight:600 }}>{c.name}</div>
                <div style={{ fontSize:"0.62rem", color:"#94a3b8" }}>{c.issuer}{c.date ? ` · ${c.date}` : ""}</div>
              </div>
            ))}
          </SideBlock>
        )}
      </div>

      {/* MAIN */}
      <div style={{ flex:1, padding:"36px 30px" }}>
        <div style={{ borderBottom:`2px solid #f1f5f9`, paddingBottom:14, marginBottom:22 }}>
          <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"2.2rem", color:"#0f172a", lineHeight:1 }}>{name}</div>
          <div style={{ fontSize:"0.75rem", color:ac, letterSpacing:"2.5px", textTransform:"uppercase", marginTop:5, fontWeight:600 }}>{p.jobTitle}</div>
        </div>

        {p.summary && (
          <MS title="Profile">
            <div style={{ fontSize:"0.8rem", lineHeight:1.8, color:"#475569", borderLeft:`3px solid ${ac}`, paddingLeft:12, background:"#fafafa", padding:"10px 13px", borderRadius:"0 6px 6px 0" }}>{p.summary}</div>
          </MS>
        )}

        {experiences.length > 0 && (
          <MS title="Experience">
            {experiences.map((e) => <ME key={e.id} {...e} ac={ac} />)}
          </MS>
        )}

        {educations.length > 0 && (
          <MS title="Education">
            {educations.map((e) => (
              <div key={e.id} style={{ marginBottom:12, paddingLeft:10, borderLeft:`2px solid ${ac}22` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div style={{ fontWeight:700, fontSize:"0.85rem", color:"#0f172a" }}>{e.degree}</div>
                  {e.period && <div style={{ fontSize:"0.66rem", color:"#94a3b8", background:"#f1f5f9", padding:"2px 8px", borderRadius:10, whiteSpace:"nowrap" }}>{e.period}</div>}
                </div>
                <div style={{ fontSize:"0.74rem", color:ac, fontWeight:600, marginTop:2 }}>{e.school}{e.gpa ? ` · GPA ${e.gpa}` : ""}</div>
                {e.honors && <div style={{ fontSize:"0.7rem", color:"#64748b", marginTop:2 }}>{e.honors}</div>}
              </div>
            ))}
          </MS>
        )}

        {projects.length > 0 && (
          <MS title="Projects">
            {projects.map((pr) => (
              <div key={pr.id} style={{ marginBottom:13, paddingLeft:10, borderLeft:`2px solid ${ac}22` }}>
                <div style={{ fontWeight:700, fontSize:"0.85rem", color:"#0f172a" }}>{pr.name}</div>
                {pr.desc && <div style={{ fontSize:"0.74rem", color:"#475569", lineHeight:1.65, margin:"3px 0" }}>{pr.desc}</div>}
                {pr.tech && <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:5 }}>{pr.tech.split(",").map((t) => <span key={t} style={{ background:`${ac}15`, color:ac, padding:"2px 8px", borderRadius:10, fontSize:"0.63rem", fontWeight:600 }}>{t.trim()}</span>)}</div>}
                {pr.link && <div style={{ fontSize:"0.64rem", color:ac, marginTop:4 }}>{pr.link}</div>}
              </div>
            ))}
          </MS>
        )}
      </div>
    </div>
  );
}

function SideBlock({ title, ac, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ fontSize:"0.57rem", letterSpacing:"3px", textTransform:"uppercase", color:ac, fontWeight:700, marginBottom:9, paddingBottom:5, borderBottom:`1px solid ${ac}30` }}>{title}</div>
      {children}
    </div>
  );
}
function CI({ icon, text }) {
  return (
    <div style={{ display:"flex", alignItems:"flex-start", gap:7, marginBottom:6, fontSize:"0.68rem", color:"#94a3b8", lineHeight:1.4, wordBreak:"break-word" }}>
      <span style={{ color:"#cbd5e1", flexShrink:0, marginTop:1 }}>{icon}</span><span>{text}</span>
    </div>
  );
}
function MS({ title, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ fontSize:"0.58rem", letterSpacing:"3px", textTransform:"uppercase", color:"#0f172a", fontWeight:700, marginBottom:11, display:"flex", alignItems:"center", gap:8 }}>
        {title}<div style={{ flex:1, height:1, background:"#e2e8f0" }} />
      </div>
      {children}
    </div>
  );
}
function ME({ title, company, location, period, desc, ac }) {
  return (
    <div style={{ marginBottom:14, paddingLeft:10, borderLeft:`2px solid ${ac}30` }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8, marginBottom:2 }}>
        <div style={{ fontWeight:700, fontSize:"0.86rem", color:"#0f172a" }}>{title}</div>
        {period && <div style={{ fontSize:"0.64rem", color:"#94a3b8", background:"#f1f5f9", padding:"2px 8px", borderRadius:10, whiteSpace:"nowrap" }}>{period}</div>}
      </div>
      <div style={{ fontSize:"0.72rem", color:ac, fontWeight:600, marginBottom:4 }}>{company}{location ? ` · ${location}` : ""}</div>
      {desc && <div style={{ fontSize:"0.75rem", color:"#475569", lineHeight:1.65 }}>{desc}</div>}
    </div>
  );
}
