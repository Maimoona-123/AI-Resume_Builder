import { createContext, useContext, useState, useCallback } from "react";
const ResumeContext = createContext(null);

const EMPTY = {
  personal: { firstName:"", lastName:"", jobTitle:"", email:"", phone:"", city:"", website:"", linkedin:"", github:"", summary:"" },
  experiences: [], educations: [], skills: [], projects: [], certifications: [],
  accentColor: "#6366f1",
};

export function ResumeProvider({ children }) {
  const [data, setData] = useState(EMPTY);
  const [templateIndex, setTemplateIndex] = useState(0);
  const [zoom, setZoom] = useState(0.75);

  const updatePersonal = useCallback((field, value) =>
    setData((p) => ({ ...p, personal: { ...p.personal, [field]: value } })), []);

  const setSummary = useCallback((summary) =>
    setData((p) => ({ ...p, personal: { ...p.personal, summary } })), []);

  const setAccentColor = useCallback((color) =>
    setData((p) => ({ ...p, accentColor: color })), []);

  const addExperience = useCallback(() =>
    setData((p) => ({ ...p, experiences: [...p.experiences, { id: Date.now(), title:"", company:"", location:"", period:"", current:false, desc:"" }] })), []);
  const updateExperience = useCallback((id, field, value) =>
    setData((p) => ({ ...p, experiences: p.experiences.map((e) => e.id===id ? {...e,[field]:value} : e) })), []);
  const removeExperience = useCallback((id) =>
    setData((p) => ({ ...p, experiences: p.experiences.filter((e) => e.id!==id) })), []);

  const addEducation = useCallback(() =>
    setData((p) => ({ ...p, educations: [...p.educations, { id: Date.now(), degree:"", school:"", period:"", gpa:"", honors:"" }] })), []);
  const updateEducation = useCallback((id, field, value) =>
    setData((p) => ({ ...p, educations: p.educations.map((e) => e.id===id ? {...e,[field]:value} : e) })), []);
  const removeEducation = useCallback((id) =>
    setData((p) => ({ ...p, educations: p.educations.filter((e) => e.id!==id) })), []);

  const addSkill = useCallback((skill) =>
    setData((p) => p.skills.includes(skill) ? p : { ...p, skills: [...p.skills, skill] }), []);
  const removeSkill = useCallback((skill) =>
    setData((p) => ({ ...p, skills: p.skills.filter((s) => s!==skill) })), []);
  const setSkills = useCallback((skills) =>
    setData((p) => ({ ...p, skills })), []);

  const addProject = useCallback(() =>
    setData((p) => ({ ...p, projects: [...p.projects, { id: Date.now(), name:"", tech:"", desc:"", link:"" }] })), []);
  const updateProject = useCallback((id, field, value) =>
    setData((p) => ({ ...p, projects: p.projects.map((pr) => pr.id===id ? {...pr,[field]:value} : pr) })), []);
  const removeProject = useCallback((id) =>
    setData((p) => ({ ...p, projects: p.projects.filter((pr) => pr.id!==id) })), []);

  const addCertification = useCallback(() =>
    setData((p) => ({ ...p, certifications: [...p.certifications, { id: Date.now(), name:"", issuer:"", date:"", url:"" }] })), []);
  const updateCertification = useCallback((id, field, value) =>
    setData((p) => ({ ...p, certifications: p.certifications.map((c) => c.id===id ? {...c,[field]:value} : c) })), []);
  const removeCertification = useCallback((id) =>
    setData((p) => ({ ...p, certifications: p.certifications.filter((c) => c.id!==id) })), []);

  const cycleTemplate = useCallback((idx) => {
    if (typeof idx === "number") setTemplateIndex(idx);
    else setTemplateIndex((p) => (p + 1) % 6);
  }, []);

  const clearAll = useCallback(() => setData(EMPTY), []);

  // ATS Score calculation
  const atsScore = useCallback(() => {
    let score = 0;
    const p = data.personal;
    if (p.firstName && p.lastName) score += 10;
    if (p.email) score += 10;
    if (p.phone) score += 5;
    if (p.jobTitle) score += 10;
    if (p.summary && p.summary.length > 50) score += 15;
    if (data.experiences.length > 0) score += 15;
    if (data.experiences.some((e) => e.desc && e.desc.length > 30)) score += 10;
    if (data.educations.length > 0) score += 10;
    if (data.skills.length >= 5) score += 10;
    if (data.skills.length >= 10) score += 5;
    return Math.min(score, 100);
  }, [data]);

  // Completion percentage
  const completionPct = useCallback(() => {
    const fields = [
      data.personal.firstName, data.personal.lastName, data.personal.email,
      data.personal.phone, data.personal.jobTitle, data.personal.city,
      data.personal.summary,
    ];
    const filled = fields.filter(Boolean).length;
    const sections = [
      data.experiences.length > 0,
      data.educations.length > 0,
      data.skills.length > 0,
      data.projects.length > 0,
    ].filter(Boolean).length;
    return Math.round(((filled / fields.length) * 60) + ((sections / 4) * 40));
  }, [data]);

  return (
    <ResumeContext.Provider value={{
      data, templateIndex, zoom, setZoom,
      updatePersonal, setSummary, setAccentColor,
      addExperience, updateExperience, removeExperience,
      addEducation, updateEducation, removeEducation,
      addSkill, removeSkill, setSkills,
      addProject, updateProject, removeProject,
      addCertification, updateCertification, removeCertification,
      clearAll, cycleTemplate, atsScore, completionPct,
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResumeStore() { return useContext(ResumeContext); }
