import { useResumeStore } from "../store/resumeStore";
import "./StatsPanel.css";

export function StatsPanel() {
  const { atsScore, completionPct, data } = useResumeStore();
  const score = atsScore();
  const pct   = completionPct();
  const atsColor = score >= 80 ? "#34d399" : score >= 50 ? "#f59e0b" : "#f87171";
  const pctColor = pct  >= 80 ? "#34d399" : pct  >= 50 ? "#f59e0b" : "#f87171";

  const checks = [
    { label: "Full name",   done: !!(data.personal.firstName && data.personal.lastName) },
    { label: "Email",       done: !!data.personal.email },
    { label: "Job title",   done: !!data.personal.jobTitle },
    { label: "Summary",     done: data.personal.summary?.length > 50 },
    { label: "Experience",  done: data.experiences.length > 0 },
    { label: "Education",   done: data.educations.length > 0 },
    { label: "5+ skills",   done: data.skills.length >= 5 },
    { label: "Project",     done: data.projects.length > 0 },
  ];

  const tips = [
    !data.personal.summary && "Add a professional summary",
    data.skills.length < 5 && "Add at least 5 skills",
    data.experiences.length === 0 && "Add work experience",
    data.experiences.length > 0 && data.experiences.every(e => !e.desc || e.desc.length < 30) && "Expand your job descriptions",
  ].filter(Boolean);

  return (
    <aside className="stats-panel">
      <div className="stats-header">Resume Score</div>

      {/* ATS Ring */}
      <div className="score-ring-wrap">
        <svg viewBox="0 0 100 100" className="score-ring">
          <circle cx="50" cy="50" r="38" fill="none" stroke="var(--border)" strokeWidth="7"/>
          <circle
            cx="50" cy="50" r="38" fill="none"
            stroke={atsColor} strokeWidth="7"
            strokeDasharray={`${(score / 100) * 238.76} 238.76`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            style={{ transition: "stroke-dasharray 0.7s ease" }}
          />
          <text x="50" y="45" textAnchor="middle" fontSize="17" fontWeight="700" fill={atsColor} fontFamily="Sora,sans-serif">{score}</text>
          <text x="50" y="58" textAnchor="middle" fontSize="7.5" fill="var(--text-mute)" fontFamily="Sora,sans-serif">ATS SCORE</text>
        </svg>
      </div>

      <div className="stat-badge" style={{ color: atsColor }}>
        {score >= 80 ? "🎯 Excellent" : score >= 60 ? "👍 Good" : score >= 40 ? "⚠ Fair" : "❌ Needs work"}
      </div>

      {/* Completion */}
      <div className="stats-section">
        <div className="stats-section-label">Completion</div>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
          <span style={{ fontSize:"0.68rem", color:"var(--text-sec)" }}>Profile filled</span>
          <span style={{ fontSize:"0.7rem", fontWeight:700, color:pctColor }}>{pct}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width:`${pct}%`, background:pctColor }} />
        </div>
      </div>

      {/* Checklist */}
      <div className="stats-section">
        <div className="stats-section-label">Checklist</div>
        <div className="checklist">
          {checks.map((c) => (
            <div key={c.label} className={`check-item ${c.done ? "done" : ""}`}>
              <span className="check-icon">{c.done ? "✓" : "○"}</span>
              <span className="check-label">{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      {tips.length > 0 && (
        <div className="stats-section">
          <div className="stats-section-label">Tips</div>
          <div className="tip-list">
            {tips.map((t) => (
              <div key={t} className="tip-item">
                <span style={{ color:"var(--gold)", flexShrink:0 }}>→</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {score >= 80 && (
        <div style={{ textAlign:"center", fontSize:"0.7rem", color:"var(--success)", padding:"4px 0", lineHeight:1.5 }}>
          🎉 ATS ready!
        </div>
      )}
    </aside>
  );
}
