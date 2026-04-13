import { useState, useRef } from "react";
import { Sidebar } from "./components/Sidebar";
import { CVPreview } from "./components/CVPreview";
import { Header } from "./components/Header";

export default function App() {
  const [activeTab, setActiveTab] = useState("personal");
  const cvRef = useRef(null);

  return (
    <div className="app-shell">
      <Header cvRef={cvRef} />
      <div className="app-body">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <CVPreview ref={cvRef} />
      </div>
    </div>
  );
}
