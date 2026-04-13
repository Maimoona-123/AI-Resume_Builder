/* Template 3: Indigo Split — gradient header, 3-column layout, timeline dots */
export function Template3({ data }) {
  const { personal: p, experiences, educations, skills, projects, certifications, accentColor } = data;
  const ac   = accentColor || "#6366f1";
  const name = `${p.firstName || "Your"} ${p.lastName || "Name"}`;
  const ini  = `${(p.firstName||"Y")[0]}${(p.lastName||"N")[0]}`.toUpperCase();

  return (
    <div style={{ fontFamily:"'Sora',sans-serif", minHeight:1122, background:"#fff" }}>
      {/* GRADIENT HEADER */}
      <div style={{ background:`linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,${ac} 100%)`, padding:"38px 44px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", bottom:-60, right:-40, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.04)" }} />
        <div style={{ display:"flex", alignItems:"center", gap:22, position:"relative" }}>
          <div style={{ width:78, height:78, borderRadius:"50%", background:"rgba(255,255,255,0.15)", border:"2px solid rgba(255,255,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.65rem", fontFamily:"'DM Serif Display',serif", color:"#fff", fontWeight:700, flexShrink:0 }}>{ini}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"2rem", color:"#fff", lineHeight:1.1 }}>{name}</div>
            <div style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.7)", letterSpacing:"2.5px", textTransform:"uppercase", marginTop:5 }}>{p.jobTitle || "Your Title"}</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:5, alignItems:"flex-end" }}>
            {p.email    && <Pill text={p.email} />}
            {p.phone    && <Pill text={p.phone} />}
            {p.city     && <Pill text={p.city} />}
            {p.linkedin && <Pill text={p.linkedin} ac />}
            {p.github   && <Pill text={p.github} ac />}
          </div>
        </div>
        {p.summary && (
          <div style={{ marginTop:18, padding:"11px 15px", background:"rgba(255,255,255,0.09)", borderRadius:8, borderLeft:"3px solid rgba(255,255,255,0.35)", position:"relative" }}>
            <div style={{ fontSize:"0.77rem", color:"rgba(255,255,255,0.87)", lineHeight:1.72 }}>{p.summary}</div>
          </div>
        )}
      </div>

      {/* 3-COL BODY */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 165px", minHeight:900 }}>
        {/* Col 1 */}
        <div style={{ padding:"26px 22px 26px 34px", borderRight:"1px solid #f3f4f6" }}>
          {experiences.length > 0 && (
            <Sp3Sec title="Experience">
              {experiences.map((e, i) => (
                <div key={e.id} style={{ marginBottom:i<experiences.length-1?16:0, paddingLeft:14, borderLeft:`2px solid #e0e7ff`, position:"relative" }}>
                  <div style={{ position:"absolute", left:-5, top:5, width:8, height:8, borderRadius:"50%", background:ac, border:"2px solid #fff" }} />
                  <div style={{ fontWeight:700, fontSize:"0.83rem", color:"#1e1b4b" }}>{e.title}</div>
                  <div style={{ fontSize:"0.7rem", color:ac, marginTop:2, fontWeight:600 }}>{e.company}{e.location ? ` · ${e.location}` : ""}</div>
                  {e.period && <div style={{ fontSize:"0.63rem", color:"#9ca3af", marginTop:2 }}>{e.period}</div>}
                  {e.desc && <div style={{ fontSize:"0.72rem", color:"#4b5563", lineHeight:1.65, marginTop:4 }}>{e.desc}</div>}
                </div>
              ))}
            </Sp3Sec>
          )}

          {educations.length > 0 && (
            <Sp3Sec title="Education">
              {educations.map((e, i) => (
                <div key={e.id} style={{ marginBottom:i<educations.length-1?12:0, paddingLeft:14, borderLeft:"2px solid #e0e7ff", position:"relative" }}>
                  <div style={{ position:"absolute", left:-5, top:5, width:8, height:8, borderRadius:"50%", background:ac, border:"2px solid #fff" }} />
                  <div style={{ fontWeight:700, fontSize:"0.82rem", color:"#1e1b4b" }}>{e.degree}</div>
                  <div style={{ fontSize:"0.7rem", color:ac, marginTop:2, fontWeight:600 }}>{e.school}</div>
                  <div style={{ fontSize:"0.63rem", color:"#9ca3af", marginTop:2 }}>{e.period}{e.gpa ? ` · GPA ${e.gpa}` : ""}</div>
                </div>
              ))}
            </Sp3Sec>
          )}
        </div>

        {/* Col 2 */}
        <div style={{ padding:"26px 22px", borderRight:"1px solid #f3f4f6" }}>
          {projects.length > 0 && (
            <Sp3Sec title="Projects">
              {projects.map((pr) => (
                <div key={pr.id} style={{ marginBottom:13, padding:"11px", background:"#fafafa", borderRadius:8, border:"1px solid #f3f4f6" }}>
                  <div style={{ fontWeight:700, fontSize:"0.82rem", color:"#1e1b4b" }}>{pr.name}</div>
                  {pr.desc && <div style={{ fontSize:"0.72rem", color:"#4b5563", lineHeight:1.6, margin:"3px 0" }}>{pr.desc}</div>}
                  {pr.tech && <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginTop:5 }}>{pr.tech.split(",").map((t) => <span key={t} style={{ background:`${ac}18`, color:ac, padding:"2px 6px", borderRadius:4, fontSize:"0.61rem", fontWeight:600 }}>{t.trim()}</span>)}</div>}
                  {pr.link && <div style={{ fontSize:"0.63rem", color:ac, marginTop:4 }}>{pr.link}</div>}
                </div>
              ))}
            </Sp3Sec>
          )}

          {certifications.length > 0 && (
            <Sp3Sec title="Certifications">
              {certifications.map((c) => (
                <div key={c.id} style={{ marginBottom:10, padding:"8px 10px", background:"#f5f3ff", borderRadius:6, border:`1px solid ${ac}30` }}>
                  <div style={{ fontSize:"0.74rem", fontWeight:700, color:"#1e1b4b" }}>{c.name}</div>
                  <div style={{ fontSize:"0.65rem", color:"#6b7280" }}>{c.issuer}{c.date ? ` · ${c.date}` : ""}</div>
                </div>
              ))}
            </Sp3Sec>
          )}
        </div>

        {/* Col 3: Skills */}
        <div style={{ padding:"26px 18px", background:"#fafafa" }}>
          {skills.length > 0 && (
            <Sp3Sec title="Skills">
              {skills.map((s) => (
                <div key={s} style={{ marginBottom:7 }}>
                  <div style={{ fontSize:"0.71rem", color:"#374151", fontWeight:600, marginBottom:3 }}>{s}</div>
                  <div style={{ height:3, background:"#e5e7eb", borderRadius:2 }}>
                    <div style={{ height:"100%", width:`${52+(s.charCodeAt(0)*13%44)}%`, background:`linear-gradient(90deg,${ac},${ac}88)`, borderRadius:2 }} />
                  </div>
                </div>
              ))}
            </Sp3Sec>
          )}
        </div>
      </div>
    </div>
  );
}

function Pill({ text, ac }) {
  return <div style={{ display:"flex", alignItems:"center", gap:5, background:"rgba(255,255,255,0.1)", borderRadius:20, padding:"3px 10px", fontSize:"0.63rem", color: ac ? "rgba(200,200,255,0.9)" : "rgba(255,255,255,0.8)" }}>{text}</div>;
}
function Sp3Sec({ title, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ fontSize:"0.57rem", letterSpacing:"3px", textTransform:"uppercase", color:"#374151", fontWeight:700, marginBottom:11, paddingBottom:6, borderBottom:"2px solid #f3f4f6" }}>{title}</div>
      {children}
    </div>
  );
}
