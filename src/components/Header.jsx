import { useState } from "react";
import { useResumeStore } from "../store/resumeStore";
import { useTheme } from "../store/themeStore";
import "./Header.css";

const TEMPLATES = [
  { name: "Executive" },
  { name: "Minimal"   },
  { name: "Creative"  },
  { name: "Indigo"    },
  { name: "Slate"     },
  { name: "Forest"    },
];

export function Header({ cvRef }) {
  const { templateIndex, cycleTemplate, data, clearAll, zoom, setZoom } = useResumeStore();
  const { isDark, toggle } = useTheme();
  const [downloading, setDownloading] = useState(false);

  async function downloadPDF() {
    if (!window.html2pdf) {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      document.head.appendChild(s);
      await new Promise((r) => (s.onload = r));
    }
    setDownloading(true);
    try {
      const fn = `${data.personal.firstName || "resume"}_${data.personal.lastName || "cv"}`.toLowerCase();
      await window.html2pdf()
        .set({
          margin: 0,
          filename: `${fn}.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2.5, useCORS: true, letterRendering: true, logging: false },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(cvRef.current)
        .save();
    } catch (e) { console.error(e); }
    setDownloading(false);
  }

  return (
    <header className="header">
      {/* BRAND */}
      <div className="brand">
        <div className="brand-mark">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="9" y1="13" x2="15" y2="13"/>
            <line x1="9" y1="17" x2="13" y2="17"/>
          </svg>
        </div>
        <span className="brand-name">ResumeAI</span>
      </div>

      <div className="header-divider" />

      {/* TEMPLATES */}
      <div className="tpl-group">
        <span className="tpl-label">Template</span>
        <div className="tpl-pills">
          {TEMPLATES.map((t, i) => (
            <button
              key={i}
              className={`tpl-pill ${i === templateIndex ? "active" : ""}`}
              onClick={() => cycleTemplate(i)}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="header-spacer" />

      {/* ZOOM */}
      <div className="zoom-wrap">
        <button className="hdr-icon-btn" onClick={() => setZoom(Math.max(0.5, zoom - 0.05))} title="Zoom out">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
        </button>
        <span className="zoom-val">{Math.round(zoom * 100)}%</span>
        <button className="hdr-icon-btn" onClick={() => setZoom(Math.min(1.1, zoom + 0.05))} title="Zoom in">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
        </button>
      </div>

      <div className="header-divider" />

      {/* THEME TOGGLE */}
      <button className="hdr-icon-btn" onClick={toggle} title={isDark ? "Light mode" : "Dark mode"}>
        {isDark
          ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        }
      </button>

      {/* RESET */}
      <button className="hdr-icon-btn" onClick={clearAll} title="Reset all fields">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.5"/></svg>
      </button>

      <div className="header-divider" />

      {/* DOWNLOAD */}
      <button className="btn-download" onClick={downloadPDF} disabled={downloading}>
        {downloading ? (
          <><span className="spinner" style={{ borderTopColor: "#fff", width:12, height:12, borderWidth:2 }} /> Exporting…</>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export PDF
          </>
        )}
      </button>
    </header>
  );
}
