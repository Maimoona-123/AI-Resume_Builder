import { useState } from "react";
import { useResumeStore } from "../store/resumeStore";
import { callAI } from "../utils/ai";
import "./Sidebar.css";

const TABS = [
  { id: "personal",       label: "Personal"       },
  { id: "experience",     label: "Experience"     },
  { id: "education",      label: "Education"      },
  { id: "skills",         label: "Skills"         },
  { id: "projects",       label: "Projects"       },
  { id: "certifications", label: "Certifications" },
  { id: "tools",          label: "AI Tools"       },
];

export function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      <nav className="tab-nav">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-body">
        {activeTab === "personal"       && <PersonalPanel />}
        {activeTab === "experience"     && <ExperiencePanel />}
        {activeTab === "education"      && <EducationPanel />}
        {activeTab === "skills"         && <SkillsPanel />}
        {activeTab === "projects"       && <ProjectsPanel />}
        {activeTab === "certifications" && <CertPanel />}
        {activeTab === "tools"          && <AIToolsPanel />}
      </div>
    </aside>
  );
}

/* ─────────────── PERSONAL ─────────────── */
function PersonalPanel() {
  const { data, updatePersonal, setSummary } = useResumeStore();
  const p = data.personal;
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function genSummary() {
    const expText = data.experiences.map((e) => `${e.title} at ${e.company}`).join(", ");
    if (!p.firstName && !p.jobTitle) {
      return setStatus({ type: "error", text: "Add your name or job title first." });
    }
    setLoading(true);
    setStatus({ type: "info", text: "Writing your summary…" });
    const r = await callAI(
      `Write a professional resume summary (2-3 sentences, ~70 words) for:
Name: ${p.firstName} ${p.lastName}
Title: ${p.jobTitle || "Professional"}
Experience: ${expText || "entry level"}
Skills: ${data.skills.slice(0, 8).join(", ") || "various"}
Rules: first-person, confident, no buzzwords, ATS-friendly. Return ONLY the summary.`,
      200
    );
    if (r.ok) { setSummary(r.text); setStatus({ type: "success", text: "Summary ready!" }); }
    else setStatus({ type: "error", text: r.error });
    setLoading(false);
    setTimeout(() => setStatus(null), 3000);
  }

  const up = (f) => (e) => updatePersonal(f, e.target.value);

  return (
    <div>
      {status && <div className={`status-bar ${status.type}`}>{status.text}</div>}

      <button className="btn-ai" onClick={genSummary} disabled={loading}>
        {loading ? <><span className="spinner" /> Writing summary…</> : <>✦ Generate AI Summary</>}
      </button>

      <div className="form-row">
        <input placeholder="First name" value={p.firstName} onChange={up("firstName")} />
        <input placeholder="Last name"  value={p.lastName}  onChange={up("lastName")}  />
      </div>
      <input placeholder="Job title — e.g. Senior Product Designer" value={p.jobTitle} onChange={up("jobTitle")} style={{ marginTop: 8 }} />
      <input placeholder="Email address" type="email" value={p.email} onChange={up("email")} style={{ marginTop: 8 }} />
      <div className="form-row" style={{ marginTop: 8 }}>
        <input placeholder="Phone" value={p.phone} onChange={up("phone")} />
        <input placeholder="City, Country" value={p.city}  onChange={up("city")}  />
      </div>
      <input placeholder="LinkedIn URL" value={p.linkedin} onChange={up("linkedin")} style={{ marginTop: 8 }} />
      <input placeholder="GitHub / Portfolio" value={p.github} onChange={up("github")} style={{ marginTop: 8 }} />
      <input placeholder="Website" value={p.website} onChange={up("website")} style={{ marginTop: 8 }} />
      <textarea
        placeholder="Professional summary — or click Generate above to let AI write it for you"
        value={p.summary}
        onChange={up("summary")}
        style={{ marginTop: 8, minHeight: 90 }}
      />
    </div>
  );
}

/* ─────────────── EXPERIENCE ─────────────── */
function ExperiencePanel() {
  const { data, addExperience, updateExperience, removeExperience } = useResumeStore();
  const [loading, setLoading] = useState({});

  async function improveDesc(id, desc) {
    if (!desc.trim()) return;
    setLoading((p) => ({ ...p, [id]: true }));
    const r = await callAI(
      `Rewrite this resume bullet into a powerful, quantified achievement using action verbs. Max 2 sentences. Return ONLY the improved text:\n\n${desc}`,
      180
    );
    if (r.ok) updateExperience(id, "desc", r.text);
    setLoading((p) => ({ ...p, [id]: false }));
  }

  return (
    <div>
      {data.experiences.length === 0 && (
        <div className="empty-hint">No experience yet — add your first role below.</div>
      )}
      {data.experiences.map((e) => (
        <div className="entry-card" key={e.id}>
          <div className="entry-card-header">
            <span className="entry-card-title">{e.title || "New position"}</span>
            <button className="btn-icon" onClick={() => removeExperience(e.id)}>✕</button>
          </div>
          <div className="form-row">
            <input placeholder="Job title" value={e.title}   onChange={(ev) => updateExperience(e.id, "title",   ev.target.value)} />
            <input placeholder="Company"   value={e.company} onChange={(ev) => updateExperience(e.id, "company", ev.target.value)} />
          </div>
          <div className="form-row" style={{ marginTop: 8 }}>
            <input placeholder="Jan 2022 – Present" value={e.period}   onChange={(ev) => updateExperience(e.id, "period",   ev.target.value)} />
            <input placeholder="Location / Remote"  value={e.location} onChange={(ev) => updateExperience(e.id, "location", ev.target.value)} />
          </div>
          <textarea
            placeholder="Describe your achievements… (tip: use numbers & results)"
            value={e.desc}
            onChange={(ev) => updateExperience(e.id, "desc", ev.target.value)}
            style={{ marginTop: 8 }}
          />
          <button
            className="btn-improve"
            onClick={() => improveDesc(e.id, e.desc)}
            disabled={loading[e.id] || !e.desc?.trim()}
          >
            {loading[e.id] ? <><span className="spinner" /> Improving…</> : <>✦ AI Improve</>}
          </button>
        </div>
      ))}
      <button className="btn-add" onClick={addExperience}>+ Add Experience</button>
    </div>
  );
}

/* ─────────────── EDUCATION ─────────────── */
function EducationPanel() {
  const { data, addEducation, updateEducation, removeEducation } = useResumeStore();
  return (
    <div>
      {data.educations.length === 0 && (
        <div className="empty-hint">No education added yet.</div>
      )}
      {data.educations.map((e) => (
        <div className="entry-card" key={e.id}>
          <div className="entry-card-header">
            <span className="entry-card-title">{e.degree || "New degree"}</span>
            <button className="btn-icon" onClick={() => removeEducation(e.id)}>✕</button>
          </div>
          <input placeholder="Degree — e.g. BSc Computer Science" value={e.degree} onChange={(ev) => updateEducation(e.id, "degree", ev.target.value)} />
          <input placeholder="University / Institution" value={e.school} onChange={(ev) => updateEducation(e.id, "school", ev.target.value)} style={{ marginTop: 8 }} />
          <div className="form-row" style={{ marginTop: 8 }}>
            <input placeholder="2020 – 2024" value={e.period} onChange={(ev) => updateEducation(e.id, "period", ev.target.value)} />
            <input placeholder="GPA / Grade"  value={e.gpa}    onChange={(ev) => updateEducation(e.id, "gpa",    ev.target.value)} />
          </div>
          <input placeholder="Honors, awards, activities" value={e.honors} onChange={(ev) => updateEducation(e.id, "honors", ev.target.value)} style={{ marginTop: 8 }} />
        </div>
      ))}
      <button className="btn-add" onClick={addEducation}>+ Add Education</button>
    </div>
  );
}

/* ─────────────── SKILLS ─────────────── */
function SkillsPanel() {
  const { data, addSkill, removeSkill, setSkills } = useResumeStore();
  const [input, setInput]   = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleAdd() {
    input.split(",").map((s) => s.trim()).filter(Boolean).forEach(addSkill);
    setInput("");
  }

  async function suggestSkills() {
    const { jobTitle } = data.personal;
    if (!jobTitle) return setStatus({ type: "error", text: "Add a job title first." });
    setLoading(true);
    setStatus({ type: "info", text: "Finding relevant skills…" });
    const r = await callAI(
      `List 14 relevant skills for a "${jobTitle}" role. Mix: hard skills, tools, soft skills. Return ONLY a comma-separated list.`,
      150
    );
    if (r.ok) {
      const ns = r.text.split(",").map((s) => s.trim()).filter(Boolean);
      setSkills([...new Set([...data.skills, ...ns])]);
      setStatus({ type: "success", text: `${ns.length} skills added!` });
    } else setStatus({ type: "error", text: r.error });
    setLoading(false);
    setTimeout(() => setStatus(null), 3000);
  }

  return (
    <div>
      {status && <div className={`status-bar ${status.type}`}>{status.text}</div>}
      <button className="btn-ai" onClick={suggestSkills} disabled={loading}>
        {loading ? <><span className="spinner" /> Suggesting…</> : <>✦ AI Suggest Skills</>}
      </button>
      <div className="skill-row">
        <input
          placeholder="Type skills, separate with comma"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button className="add-btn-sm" onClick={handleAdd}>+</button>
      </div>
      <div className="skill-tags" style={{ marginTop: 12 }}>
        {data.skills.length === 0 && (
          <span style={{ color: "var(--text-mute)", fontSize: "0.76rem", fontStyle: "italic" }}>
            No skills yet
          </span>
        )}
        {data.skills.map((s) => (
          <div className="skill-tag" key={s}>
            {s}<button onClick={() => removeSkill(s)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── PROJECTS ─────────────── */
function ProjectsPanel() {
  const { data, addProject, updateProject, removeProject } = useResumeStore();
  return (
    <div>
      {data.projects.length === 0 && (
        <div className="empty-hint">Showcase your best projects here.</div>
      )}
      {data.projects.map((p) => (
        <div className="entry-card" key={p.id}>
          <div className="entry-card-header">
            <span className="entry-card-title">{p.name || "New project"}</span>
            <button className="btn-icon" onClick={() => removeProject(p.id)}>✕</button>
          </div>
          <input placeholder="Project name" value={p.name} onChange={(ev) => updateProject(p.id, "name", ev.target.value)} />
          <input placeholder="Technologies — React, Node.js, PostgreSQL" value={p.tech} onChange={(ev) => updateProject(p.id, "tech", ev.target.value)} style={{ marginTop: 8 }} />
          <textarea placeholder="What you built and the impact it had…" value={p.desc} onChange={(ev) => updateProject(p.id, "desc", ev.target.value)} style={{ marginTop: 8 }} />
          <input placeholder="GitHub or live URL" value={p.link} onChange={(ev) => updateProject(p.id, "link", ev.target.value)} style={{ marginTop: 8 }} />
        </div>
      ))}
      <button className="btn-add" onClick={addProject}>+ Add Project</button>
    </div>
  );
}

/* ─────────────── CERTIFICATIONS ─────────────── */
function CertPanel() {
  const { data, addCertification, updateCertification, removeCertification } = useResumeStore();
  return (
    <div>
      {data.certifications.length === 0 && (
        <div className="empty-hint">Add licenses, certifications, or awards.</div>
      )}
      {data.certifications.map((c) => (
        <div className="entry-card" key={c.id}>
          <div className="entry-card-header">
            <span className="entry-card-title">{c.name || "New certification"}</span>
            <button className="btn-icon" onClick={() => removeCertification(c.id)}>✕</button>
          </div>
          <input placeholder="Certification name" value={c.name}   onChange={(ev) => updateCertification(c.id, "name",   ev.target.value)} />
          <input placeholder="Issuing organization" value={c.issuer} onChange={(ev) => updateCertification(c.id, "issuer", ev.target.value)} style={{ marginTop: 8 }} />
          <div className="form-row" style={{ marginTop: 8 }}>
            <input placeholder="Date — March 2024" value={c.date} onChange={(ev) => updateCertification(c.id, "date", ev.target.value)} />
            <input placeholder="Credential URL"    value={c.url}  onChange={(ev) => updateCertification(c.id, "url",  ev.target.value)} />
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={addCertification}>+ Add Certification</button>
    </div>
  );
}

/* ─────────────── AI TOOLS ─────────────── */
const ACCENT_PRESETS = ["#6366f1","#0ea5e9","#10b981","#f59e0b","#ef4444","#ec4899","#8b5cf6","#14b8a6","#f97316","#1e293b"];

function AIToolsPanel() {
  const { data, setAccentColor, setSkills, updatePersonal, setSummary } = useResumeStore();

  return (
    <div>
      {/* JD Scanner */}
      <JDScanner />
      <div className="divider" />
      {/* Tone Rewriter */}
      <ToneRewriter />
      <div className="divider" />
      {/* Accent Color */}
      <div className="tools-section-title">Accent Color</div>
      <div className="color-presets">
        {ACCENT_PRESETS.map((c) => (
          <button
            key={c}
            className={`color-swatch ${data.accentColor === c ? "selected" : ""}`}
            style={{ background: c }}
            onClick={() => setAccentColor(c)}
            title={c}
          />
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
        <input
          type="color"
          value={data.accentColor}
          onChange={(e) => setAccentColor(e.target.value)}
          style={{ width: 38, height: 30, padding: 2, cursor: "pointer", borderRadius: 4 }}
        />
        <span style={{ fontSize: "0.72rem", color: "var(--text-mute)", fontFamily: "monospace" }}>
          {data.accentColor}
        </span>
      </div>
    </div>
  );
}

/* ── JD SCANNER — paste job description, get matched keywords ── */
function JDScanner() {
  const { data, setSkills } = useResumeStore();
  const [jd, setJd]         = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function scan() {
    if (!jd.trim()) return;
    setLoading(true);
    setResult(null);
    const r = await callAI(
      `Analyze this job description and extract:
1. Top 10 keywords/skills the employer wants (comma-separated)
2. One sentence on what they're looking for

Job Description:
${jd.slice(0, 1200)}

Respond in this exact format:
KEYWORDS: skill1, skill2, skill3, ...
INSIGHT: one sentence here`,
      250
    );
    if (r.ok) {
      const lines = r.text.split("\n");
      const kwLine = lines.find((l) => l.startsWith("KEYWORDS:"));
      const inLine = lines.find((l) => l.startsWith("INSIGHT:"));
      const keywords = kwLine ? kwLine.replace("KEYWORDS:", "").trim().split(",").map((s) => s.trim()).filter(Boolean) : [];
      const insight  = inLine ? inLine.replace("INSIGHT:", "").trim() : "";
      setResult({ keywords, insight });
    }
    setLoading(false);
  }

  function addAll() {
    if (!result) return;
    setSkills([...new Set([...data.skills, ...result.keywords])]);
    setResult((r) => ({ ...r, added: true }));
  }

  return (
    <div>
      <div className="tools-section-title">
        Job Description Scanner
        <span className="tools-badge">New</span>
      </div>
      <p className="tools-desc">Paste a job posting — AI extracts what they're looking for and matches it to your resume.</p>
      <textarea
        placeholder="Paste the job description here…"
        value={jd}
        onChange={(e) => setJd(e.target.value)}
        style={{ minHeight: 100, marginBottom: 8 }}
      />
      <button className="btn-ai" onClick={scan} disabled={loading || !jd.trim()}>
        {loading ? <><span className="spinner" /> Scanning…</> : <>✦ Scan Job Description</>}
      </button>
      {result && (
        <div className="jd-result">
          {result.insight && (
            <div className="jd-insight">"{result.insight}"</div>
          )}
          <div className="jd-kw-label">Top keywords found:</div>
          <div className="skill-tags" style={{ marginBottom: 10 }}>
            {result.keywords.map((k) => (
              <div className="skill-tag jd-kw" key={k}>{k}</div>
            ))}
          </div>
          <button className="btn-add-kw" onClick={addAll} disabled={result.added}>
            {result.added ? "✓ Added to skills" : `+ Add all to my skills`}
          </button>
        </div>
      )}
    </div>
  );
}

/* ── TONE REWRITER — rewrite summary in different tones ── */
function ToneRewriter() {
  const { data, setSummary } = useResumeStore();
  const [tone, setTone]   = useState("confident");
  const [loading, setLoading] = useState(false);
  const [status, setStatus]   = useState(null);

  const TONES = [
    { id: "confident",  label: "Confident"  },
    { id: "creative",   label: "Creative"   },
    { id: "technical",  label: "Technical"  },
    { id: "leadership", label: "Leadership" },
    { id: "concise",    label: "Concise"    },
  ];

  async function rewrite() {
    if (!data.personal.summary) {
      return setStatus({ type: "error", text: "Add a summary first (Personal tab)." });
    }
    setLoading(true);
    setStatus({ type: "info", text: `Rewriting in ${tone} tone…` });
    const r = await callAI(
      `Rewrite this resume summary in a "${tone}" tone. Keep it 2-3 sentences, professional, ATS-friendly. Return ONLY the rewritten text.\n\nOriginal:\n${data.personal.summary}`,
      200
    );
    if (r.ok) { setSummary(r.text); setStatus({ type: "success", text: "Summary rewritten!" }); }
    else setStatus({ type: "error", text: r.error });
    setLoading(false);
    setTimeout(() => setStatus(null), 3000);
  }

  return (
    <div>
      <div className="tools-section-title">Tone Rewriter</div>
      <p className="tools-desc">Rewrite your summary in a different tone — same content, different style.</p>
      {status && <div className={`status-bar ${status.type}`}>{status.text}</div>}
      <div className="tone-pills">
        {TONES.map((t) => (
          <button
            key={t.id}
            className={`tone-pill ${tone === t.id ? "active" : ""}`}
            onClick={() => setTone(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <button className="btn-ai" onClick={rewrite} disabled={loading} style={{ marginTop: 10 }}>
        {loading ? <><span className="spinner" /> Rewriting…</> : <>✦ Rewrite Summary</>}
      </button>
    </div>
  );
}
