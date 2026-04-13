/* Template 2: Creative Bold — teal header block, coral accents */
export function Template2({ data }) {
  const { personal: p, experiences, educations, skills, projects, certifications, accentColor } = data;
  const ac   = accentColor || "#0d9488";
  const name = `${p.firstName || "Your"} ${p.lastName || "Name"}`;
  const ini  = `${(p.firstName||"Y")[0]}${(p.lastName||"N")[0]}`.toUpperCase();

  return (
    <div style={{ fontFamily:"'Sora',sans-serif", minHeight:1122, background:"#fff" }}>
      {/* BIG HEADER */}
      <div style={{ background:"#0d4f4a", padding:"38px 44px 30px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, borderRadius:"50%", border:"2px solid rgba(255,255,255,0.06)" }} />
        <div style={{ position:"absolute", top:20, right:60, width:110, height:110, borderRadius:"50%", border:"1px solid rgba(255,255,255,0.04)" }} />

        <div style={{ display:"flex", alignItems:"center", gap:22, position:"relative" }}>
          <div style={{ width:80, height:80, borderRadius:14, background:`linear-gradient(135deg,${ac},${ac}cc)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.7rem", fontFamily:"'DM Serif Display',serif", color:"#fff", fontWeight:700, flexShrink:0 }}>{ini}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"2.1rem", color:"#fff", lineHeight:1.1 }}>{name}</div>
            <div style={{ fontSize:"0.72rem", color:ac === "#0d9488" ? "#5eead4" : `${ac}cc`, letterSpacing:"2.5px", textTransform:"uppercase", marginTop:5, fontWeight:600 }}>{p.jobTitle || "Your Title"}</div>
          </div>
          <div style={{ textAlign:"right", fontSize:"0.67rem", color:"rgba(255,255,255,0.6)", lineHeight:2.1 }}>
            {p.email && <div>{p.email}</div>}
            {p.phone && <div>{p.phone}</div>}
            {p.city  && <div>{p.city}</div>}
            {(p.linkedin || p.github) && <div style={{ color:"#5eead4" }}>{p.linkedin || p.github}</div>}
          </div>
        </div>
      </div>
      <div style={{ height:4, background:`linear-gradient(90deg,${ac},#fb7185)` }} />

      <div style={{ padding:"28px 44px" }}>
        {p.summary && (
          <div style={{ marginBottom:22, padding:"14px 18px", background:"#f0fdfa", borderRadius:10, borderLeft:`4px solid ${ac}` }}>
            <div style={{ fontSize:"0.57rem", letterSpacing:"3px", textTransform:"uppercase", color:"#0d9488", fontWeight:700, marginBottom:6 }}>Profile</div>
            <div style={{ fontSize:"0.8rem", lineHeight:1.78, color:"#374151" }}>{p.summary}</div>
          </div>
        )}

        <div style={{ display:"grid", gridTemplateColumns:"1fr 185px", gap:34 }}>
          <div>
            {experiences.length > 0 && (
              <CrSec title="Experience" ac={ac}>
                {experiences.map((e) => (
                  <div key={e.id} style={{ marginBottom:14, paddingLeft:12, borderLeft:`2px solid ${ac}22` }}>
                    <div style={{ display:"flex", justifyContent:"space-between" }}>
                      <div style={{ fontWeight:700, fontSize:"0.86rem", color:"#0d4f4a" }}>{e.title}</div>
                      {e.period && <div style={{ fontSize:"0.65rem", color:"#9ca3af", whiteSpace:"nowrap" }}>{e.period}</div>}
                    </div>
                    <div style={{ fontSize:"0.72rem", color:ac, fontWeight:600, marginTop:2, marginBottom:4 }}>{e.company}{e.location ? ` · ${e.location}` : ""}</div>
                    {e.desc && <div style={{ fontSize:"0.74rem", color:"#4b5563", lineHeight:1.65 }}>{e.desc}</div>}
                  </div>
                ))}
              </CrSec>
            )}

            {projects.length > 0 && (
              <CrSec title="Projects" ac={ac}>
                {projects.map((pr) => (
                  <div key={pr.id} style={{ marginBottom:12, padding:"10px 12px", background:"#fafafa", borderRadius:8, border:"1px solid #f0f0f0" }}>
                    <div style={{ fontWeight:700, fontSize:"0.84rem", color:"#0d4f4a" }}>{pr.name}</div>
                    {pr.desc && <div style={{ fontSize:"0.73rem", color:"#4b5563", lineHeight:1.6, margin:"3px 0" }}>{pr.desc}</div>}
                    {pr.tech && <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:5 }}>{pr.tech.split(",").map((t) => <span key={t} style={{ background:`${ac}18`, color:ac, padding:"2px 7px", borderRadius:4, fontSize:"0.62rem", fontWeight:600 }}>{t.trim()}</span>)}</div>}
                  </div>
                ))}
              </CrSec>
            )}
          </div>

          <div>
            {educations.length > 0 && (
              <CrSec title="Education" ac={ac}>
                {educations.map((e) => (
                  <div key={e.id} style={{ marginBottom:12 }}>
                    <div style={{ fontWeight:700, fontSize:"0.8rem", color:"#0d4f4a" }}>{e.degree}</div>
                    <div style={{ fontSize:"0.7rem", color:"#6b7280", marginTop:2 }}>{e.school}</div>
                    <div style={{ fontSize:"0.65rem", color:"#9ca3af", marginTop:2 }}>{e.period}{e.gpa ? ` · ${e.gpa}` : ""}</div>
                  </div>
                ))}
              </CrSec>
            )}

            {skills.length > 0 && (
              <CrSec title="Skills" ac={ac}>
                <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                  {skills.map((s) => (
                    <div key={s} style={{ display:"flex", alignItems:"center", gap:7 }}>
                      <div style={{ width:5, height:5, borderRadius:"50%", background:ac, flexShrink:0 }} />
                      <div style={{ fontSize:"0.74rem", color:"#374151" }}>{s}</div>
                    </div>
                  ))}
                </div>
              </CrSec>
            )}

            {certifications.length > 0 && (
              <CrSec title="Certifications" ac={ac}>
                {certifications.map((c) => (
                  <div key={c.id} style={{ marginBottom:8 }}>
                    <div style={{ fontSize:"0.72rem", fontWeight:700, color:"#0d4f4a" }}>{c.name}</div>
                    <div style={{ fontSize:"0.65rem", color:"#9ca3af" }}>{c.issuer}{c.date ? ` · ${c.date}` : ""}</div>
                  </div>
                ))}
              </CrSec>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CrSec({ title, ac, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:11 }}>
        <div style={{ width:14, height:3, background:ac, borderRadius:2 }} />
        <div style={{ fontSize:"0.58rem", letterSpacing:"3px", textTransform:"uppercase", color:"#374151", fontWeight:700 }}>{title}</div>
      </div>
      {children}
    </div>
  );
}
