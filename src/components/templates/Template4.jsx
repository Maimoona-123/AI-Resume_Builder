/* Template 4: Slate — top color band, two-tone sidebar, corporate professional */
export function Template4({ data }) {
  const { personal: p, experiences, educations, skills, projects, certifications, accentColor } = data;
  const ac   = accentColor || "#0f172a";
  const name = `${p.firstName || "Your"} ${p.lastName || "Name"}`;
  const ini  = `${(p.firstName||"Y")[0]}${(p.lastName||"N")[0]}`.toUpperCase();

  return (
    <div style={{ fontFamily:"'Sora',sans-serif", minHeight:1122, background:"#fff" }}>
      {/* TOP BAND */}
      <div style={{ height:8, background:`linear-gradient(90deg,${ac},${ac}88,#64748b)` }} />

      <div style={{ display:"flex", minHeight:1114 }}>
        {/* SIDEBAR */}
        <div style={{ width:220, background:"#f8fafc", borderRight:"1px solid #e2e8f0", padding:"28px 18px", flexShrink:0 }}>
          <div style={{ width:72, height:72, borderRadius:12, background:ac, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem", fontFamily:"'DM Serif Display',serif", color:"#fff", fontWeight:700, marginBottom:14 }}>{ini}</div>
          <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.15rem", color:"#0f172a", lineHeight:1.25, marginBottom:3 }}>{name}</div>
          <div style={{ fontSize:"0.63rem", color:ac, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:22, fontWeight:600, lineHeight:1.4 }}>{p.jobTitle}</div>

          <Sl4Sec title="Contact">
            {p.email    && <Sl4CI label="Email"    val={p.email} />}
            {p.phone    && <Sl4CI label="Phone"    val={p.phone} />}
            {p.city     && <Sl4CI label="Location" val={p.city} />}
            {p.website  && <Sl4CI label="Website"  val={p.website} />}
            {p.linkedin && <Sl4CI label="LinkedIn" val={p.linkedin} />}
            {p.github   && <Sl4CI label="GitHub"   val={p.github} />}
          </Sl4Sec>

          {skills.length > 0 && (
            <Sl4Sec title="Core Skills">
              {skills.map((s) => (
                <div key={s} style={{ display:"flex", alignItems:"center", gap:7, marginBottom:6 }}>
                  <div style={{ width:4, height:4, borderRadius:"50%", background:ac, flexShrink:0 }} />
                  <div style={{ fontSize:"0.71rem", color:"#334155" }}>{s}</div>
                </div>
              ))}
            </Sl4Sec>
          )}

          {certifications.length > 0 && (
            <Sl4Sec title="Certifications">
              {certifications.map((c) => (
                <div key={c.id} style={{ marginBottom:9 }}>
                  <div style={{ fontSize:"0.7rem", fontWeight:700, color:"#0f172a" }}>{c.name}</div>
                  <div style={{ fontSize:"0.63rem", color:"#64748b" }}>{c.issuer}</div>
                  {c.date && <div style={{ fontSize:"0.62rem", color:"#94a3b8" }}>{c.date}</div>}
                </div>
              ))}
            </Sl4Sec>
          )}
        </div>

        {/* MAIN */}
        <div style={{ flex:1, padding:"28px 32px" }}>
          {p.summary && (
            <div style={{ marginBottom:22, padding:"13px 15px", background:"#f8fafc", borderRadius:8, borderTop:`3px solid ${ac}` }}>
              <div style={{ fontSize:"0.57rem", letterSpacing:"3px", textTransform:"uppercase", color:"#64748b", fontWeight:700, marginBottom:6 }}>Professional Summary</div>
              <div style={{ fontSize:"0.79rem", lineHeight:1.78, color:"#475569" }}>{p.summary}</div>
            </div>
          )}

          {experiences.length > 0 && (
            <Sl4Main title="Work Experience" ac={ac}>
              {experiences.map((e) => (
                <div key={e.id} style={{ marginBottom:15, paddingBottom:15, borderBottom:"1px solid #f1f5f9" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:"0.87rem", color:"#0f172a" }}>{e.title}</div>
                      <div style={{ fontSize:"0.72rem", color:ac, fontWeight:600, marginTop:2 }}>{e.company}{e.location ? ` · ${e.location}` : ""}</div>
                    </div>
                    {e.period && <div style={{ fontSize:"0.65rem", color:"#94a3b8", background:"#f1f5f9", padding:"3px 9px", borderRadius:10, whiteSpace:"nowrap" }}>{e.period}</div>}
                  </div>
                  {e.desc && <div style={{ fontSize:"0.74rem", color:"#475569", lineHeight:1.68, marginTop:5 }}>{e.desc}</div>}
                </div>
              ))}
            </Sl4Main>
          )}

          {educations.length > 0 && (
            <Sl4Main title="Education" ac={ac}>
              {educations.map((e) => (
                <div key={e.id} style={{ marginBottom:12 }}>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <div style={{ fontWeight:700, fontSize:"0.85rem", color:"#0f172a" }}>{e.degree}</div>
                    {e.period && <div style={{ fontSize:"0.65rem", color:"#94a3b8" }}>{e.period}</div>}
                  </div>
                  <div style={{ fontSize:"0.72rem", color:ac, marginTop:2, fontWeight:600 }}>{e.school}</div>
                  {(e.gpa||e.honors) && <div style={{ fontSize:"0.69rem", color:"#64748b", marginTop:2 }}>{[e.gpa&&`GPA: ${e.gpa}`,e.honors].filter(Boolean).join(" · ")}</div>}
                </div>
              ))}
            </Sl4Main>
          )}

          {projects.length > 0 && (
            <Sl4Main title="Projects" ac={ac}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {projects.map((pr) => (
                  <div key={pr.id} style={{ padding:"10px 12px", background:"#f8fafc", borderRadius:8, border:"1px solid #e2e8f0", borderTop:`2px solid ${ac}` }}>
                    <div style={{ fontWeight:700, fontSize:"0.8rem", color:"#0f172a" }}>{pr.name}</div>
                    {pr.desc && <div style={{ fontSize:"0.71rem", color:"#475569", lineHeight:1.6, margin:"3px 0" }}>{pr.desc}</div>}
                    {pr.tech && <div style={{ fontSize:"0.63rem", color:ac, fontWeight:600, marginTop:4 }}>{pr.tech}</div>}
                  </div>
                ))}
              </div>
            </Sl4Main>
          )}
        </div>
      </div>
    </div>
  );
}

function Sl4Sec({ title, children }) {
  return (
    <div style={{ marginBottom:18 }}>
      <div style={{ fontSize:"0.56rem", letterSpacing:"2.5px", textTransform:"uppercase", color:"#94a3b8", fontWeight:700, marginBottom:8, paddingBottom:5, borderBottom:"1px solid #e2e8f0" }}>{title}</div>
      {children}
    </div>
  );
}
function Sl4CI({ label, val }) {
  return (
    <div style={{ marginBottom:6 }}>
      <div style={{ fontSize:"0.58rem", color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.5px" }}>{label}</div>
      <div style={{ fontSize:"0.69rem", color:"#334155", wordBreak:"break-word" }}>{val}</div>
    </div>
  );
}
function Sl4Main({ title, ac, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
        <div style={{ width:3, height:16, background:ac, borderRadius:2 }} />
        <div style={{ fontSize:"0.58rem", letterSpacing:"3px", textTransform:"uppercase", color:"#0f172a", fontWeight:700 }}>{title}</div>
      </div>
      {children}
    </div>
  );
}
