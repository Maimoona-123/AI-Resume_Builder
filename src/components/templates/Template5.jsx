/* Template 5: Forest — warm earth tones, elegant serif, organic asymmetric layout */
export function Template5({ data }) {
  const { personal: p, experiences, educations, skills, projects, certifications, accentColor } = data;
  const ac   = accentColor || "#166534";
  const name = `${p.firstName || "Your"} ${p.lastName || "Name"}`;
  const ini  = `${(p.firstName||"Y")[0]}${(p.lastName||"N")[0]}`.toUpperCase();

  return (
    <div style={{ fontFamily:"'Sora',sans-serif", minHeight:1122, background:"#fff" }}>
      {/* FULL WIDTH HEADER */}
      <div style={{ background:"#fafaf8", borderBottom:"1px solid #e7e5e4", padding:"36px 44px 28px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:24 }}>
          <div style={{ width:76, height:76, borderRadius:"50%", background:`${ac}20`, border:`2px solid ${ac}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.6rem", fontFamily:"'DM Serif Display',serif", color:ac, fontWeight:700, flexShrink:0 }}>{ini}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"2.1rem", color:"#1c1917", lineHeight:1 }}>{name}</div>
            <div style={{ display:"flex", alignItems:"center", gap:16, marginTop:8 }}>
              <div style={{ fontSize:"0.72rem", color:ac, letterSpacing:"2px", textTransform:"uppercase", fontWeight:700 }}>{p.jobTitle}</div>
              {p.city && <div style={{ fontSize:"0.69rem", color:"#78716c" }}>◎ {p.city}</div>}
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"auto auto", gap:"4px 16px", alignItems:"center" }}>
            {p.email    && <><span style={{ fontSize:"0.59rem", color:"#a8a29e", textTransform:"uppercase", letterSpacing:"1px" }}>Email</span><span style={{ fontSize:"0.7rem", color:"#1c1917" }}>{p.email}</span></>}
            {p.phone    && <><span style={{ fontSize:"0.59rem", color:"#a8a29e", textTransform:"uppercase", letterSpacing:"1px" }}>Phone</span><span style={{ fontSize:"0.7rem", color:"#1c1917" }}>{p.phone}</span></>}
            {p.linkedin && <><span style={{ fontSize:"0.59rem", color:"#a8a29e", textTransform:"uppercase", letterSpacing:"1px" }}>LinkedIn</span><span style={{ fontSize:"0.7rem", color:ac }}>{p.linkedin}</span></>}
            {p.github   && <><span style={{ fontSize:"0.59rem", color:"#a8a29e", textTransform:"uppercase", letterSpacing:"1px" }}>GitHub</span><span style={{ fontSize:"0.7rem", color:ac }}>{p.github}</span></>}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 195px" }}>
        <div style={{ padding:"28px 32px 28px 44px", borderRight:"1px solid #e7e5e4" }}>
          {p.summary && (
            <Fr5Sec title="About Me" ac={ac}>
              <div style={{ fontSize:"0.81rem", lineHeight:1.82, color:"#44403c", fontStyle:"italic", borderLeft:`2px solid ${ac}40`, paddingLeft:12 }}>{p.summary}</div>
            </Fr5Sec>
          )}

          {experiences.length > 0 && (
            <Fr5Sec title="Experience" ac={ac}>
              {experiences.map((e) => (
                <div key={e.id} style={{ marginBottom:16, paddingBottom:16, borderBottom:"1px solid #f5f5f4" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:3 }}>
                    <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"0.95rem", color:"#1c1917" }}>{e.title}</div>
                    {e.period && <div style={{ fontSize:"0.64rem", color:"#a8a29e", background:"#fafaf8", padding:"2px 8px", borderRadius:10, border:"1px solid #e7e5e4", whiteSpace:"nowrap" }}>{e.period}</div>}
                  </div>
                  <div style={{ fontSize:"0.72rem", color:ac, fontWeight:700, marginBottom:5 }}>{e.company}{e.location ? ` · ${e.location}` : ""}</div>
                  {e.desc && <div style={{ fontSize:"0.74rem", color:"#57534e", lineHeight:1.7 }}>{e.desc}</div>}
                </div>
              ))}
            </Fr5Sec>
          )}

          {projects.length > 0 && (
            <Fr5Sec title="Projects" ac={ac}>
              {projects.map((pr) => (
                <div key={pr.id} style={{ marginBottom:13, padding:"11px 14px", background:"#fafaf8", borderRadius:8, border:`1px solid ${ac}20`, borderLeft:`3px solid ${ac}` }}>
                  <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"0.9rem", color:"#1c1917" }}>{pr.name}</div>
                  {pr.desc && <div style={{ fontSize:"0.73rem", color:"#57534e", lineHeight:1.65, margin:"4px 0" }}>{pr.desc}</div>}
                  {pr.tech && <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:5 }}>{pr.tech.split(",").map((t) => <span key={t} style={{ background:`${ac}15`, color:ac, padding:"2px 8px", borderRadius:10, fontSize:"0.62rem", fontWeight:600 }}>{t.trim()}</span>)}</div>}
                </div>
              ))}
            </Fr5Sec>
          )}
        </div>

        {/* RIGHT */}
        <div style={{ padding:"28px 24px" }}>
          {educations.length > 0 && (
            <Fr5Sec title="Education" ac={ac}>
              {educations.map((e) => (
                <div key={e.id} style={{ marginBottom:14 }}>
                  <div style={{ fontSize:"0.82rem", fontWeight:700, color:"#1c1917" }}>{e.degree}</div>
                  <div style={{ fontSize:"0.71rem", color:ac, fontWeight:600, marginTop:2 }}>{e.school}</div>
                  <div style={{ fontSize:"0.64rem", color:"#a8a29e", marginTop:2 }}>{e.period}{e.gpa ? ` · ${e.gpa}` : ""}</div>
                  {e.honors && <div style={{ fontSize:"0.64rem", color:"#78716c", marginTop:2, fontStyle:"italic" }}>{e.honors}</div>}
                </div>
              ))}
            </Fr5Sec>
          )}

          {skills.length > 0 && (
            <Fr5Sec title="Skills" ac={ac}>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                {skills.map((s) => (
                  <div key={s} style={{ background:`${ac}10`, border:`1px solid ${ac}30`, color:ac, padding:"3px 9px", borderRadius:10, fontSize:"0.69rem", fontWeight:600 }}>{s}</div>
                ))}
              </div>
            </Fr5Sec>
          )}

          {certifications.length > 0 && (
            <Fr5Sec title="Certifications" ac={ac}>
              {certifications.map((c) => (
                <div key={c.id} style={{ marginBottom:9, padding:"7px 9px", background:`${ac}08`, borderRadius:6, border:`1px solid ${ac}20` }}>
                  <div style={{ fontSize:"0.72rem", fontWeight:700, color:"#1c1917" }}>{c.name}</div>
                  <div style={{ fontSize:"0.64rem", color:"#78716c" }}>{c.issuer}{c.date ? ` · ${c.date}` : ""}</div>
                </div>
              ))}
            </Fr5Sec>
          )}
        </div>
      </div>
    </div>
  );
}

function Fr5Sec({ title, ac, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
        <div style={{ width:20, height:2, background:ac }} />
        <div style={{ fontSize:"0.57rem", letterSpacing:"3.5px", textTransform:"uppercase", color:"#78716c", fontWeight:700 }}>{title}</div>
        <div style={{ flex:1, height:"0.5px", background:"#e7e5e4" }} />
      </div>
      {children}
    </div>
  );
}
