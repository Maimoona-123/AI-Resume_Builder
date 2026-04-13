import { forwardRef } from "react";
import { useResumeStore } from "../store/resumeStore";
import { Template0 } from "./templates/Template0";
import { Template1 } from "./templates/Template1";
import { Template2 } from "./templates/Template2";
import { Template3 } from "./templates/Template3";
import { Template4 } from "./templates/Template4";
import { Template5 } from "./templates/Template5";
import "./CVPreview.css";

const TEMPLATES = [Template0, Template1, Template2, Template3, Template4, Template5];

export const CVPreview = forwardRef(function CVPreview(_, ref) {
  const { data, templateIndex, zoom } = useResumeStore();
  const Template = TEMPLATES[templateIndex] || Template0;

  return (
    <div className="preview-panel">
      <div className="preview-inner">
        <div className="cv-scale-wrap" style={{ transform:`scale(${zoom})`, transformOrigin:"top center" }}>
          <div ref={ref} className="cv-paper">
            <Template data={data} />
          </div>
        </div>
      </div>
    </div>
  );
});
