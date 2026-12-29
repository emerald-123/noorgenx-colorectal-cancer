import React, { useState } from "react";
import {
  Activity,
  Atom,
  Beaker,
  BookOpen,
  Cpu,
  Dna,
  FlaskConical,
  GitBranch,
  Layers,
  LayoutDashboard,
  Mail,
  Network,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import NoorGenX_Colorectal_Dashboard from "./components/NoorGenX_Colorectal_Dashboard.jsx";
import NoorGenX_Colorectal_DigitalTwin from "./components/NoorGenX_Colorectal_DigitalTwin.jsx";
import NoorGenX_Colorectal_Structure3D from "./components/NoorGenX_Colorectal_Structure3D.jsx";
import NoorGenX_Colorectal_BioNeMo from "./components/NoorGenX_Colorectal_BioNeMo.jsx";
import NoorGenX_Colorectal_MAMMAL from "./components/NoorGenX_Colorectal_MAMMAL.jsx";
import NoorGenX_Colorectal_Ising from "./components/NoorGenX_Colorectal_Ising.jsx";
import NoorGenX_Colorectal_FullPipeline from "./components/NoorGenX_Colorectal_FullPipeline.jsx";
import NoorGenX_Colorectal_DeNovo from "./components/NoorGenX_Colorectal_DeNovo.jsx";
import NoorGenX_Colorectal_Repurposing from "./components/NoorGenX_Colorectal_Repurposing.jsx";
import NoorGenX_Colorectal_MorphoRestore from "./components/NoorGenX_Colorectal_MorphoRestore.jsx";
import NoorGenX_Colorectal_SLResistance from "./components/NoorGenX_Colorectal_SLResistance.jsx";
import NoorGenX_Colorectal_WetLab from "./components/NoorGenX_Colorectal_WetLab.jsx";
import NoorGenX_Colorectal_Evidence from "./components/NoorGenX_Colorectal_Evidence.jsx";
import ColorectalDocumentsTab from "./components/ColorectalDocumentsTab.jsx";
import ColorectalContactTab from "./components/ColorectalContactTab.jsx";
import { CRC_META } from "./data/colorectalData.js";

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "digital-twin", label: "Digital Twin", icon: Activity },
  { id: "structure-3d", label: "3D Structure", icon: Atom },
  { id: "bionemo", label: "BioNeMo", icon: Cpu },
  { id: "mammal", label: "MAMMAL", icon: Layers },
  { id: "ising", label: "Ising", icon: Network },
  { id: "full-pipeline", label: "Full Pipeline", icon: GitBranch },
  { id: "denovo", label: "De Novo Lab", icon: Beaker },
  { id: "repurposing", label: "Repurposing", icon: RefreshCw },
  { id: "morphorestore", label: "MorphoRestore-NX", icon: Sparkles },
  { id: "sl-resistance", label: "SL & Resistance", icon: Dna },
  { id: "wet-lab", label: "Virtual Wet Lab", icon: FlaskConical },
  { id: "evidence", label: "Evidence & Sources", icon: ShieldCheck },
  { id: "documents", label: "Documents (Admin)", icon: BookOpen },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedPdb, setSelectedPdb] = useState("8AZV");

  const handleOpenPdb = (pdbId) => {
    setSelectedPdb(pdbId);
    setActiveTab("structure-3d");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top Navigation Header (Emboss Slate Permanent Theme) */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(24, 29, 41, 0.94)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid var(--border)",
          padding: "12px 20px",
        }}
      >
        <div style={{ maxWidth: 1460, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src="/noorgenx-logo.png"
                alt="NoorGenX Logo"
                style={{ height: 34, width: "auto", borderRadius: 8 }}
              />
              <div>
                <div style={{ fontWeight: 900, fontSize: 16, color: "var(--text-hi)", letterSpacing: "-0.01em" }}>
                  {CRC_META.appName}
                </div>
                <div className="mono" style={{ fontSize: 10.5, color: "var(--teal)" }}>
                  {CRC_META.domain} · BDE-MANGO PRO · DENGE #{CRC_META.dengeId} · EMBOSS SLATE
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span className="badge badge-go">Free Open Access</span>
              <span className="badge badge-watch">Research Use Only (RUO)</span>
              <a href="https://bde.noorgenx.com" target="_blank" rel="noreferrer" className="emboss-btn">
                BDE-MANGO Hub ↗
              </a>
            </div>
          </div>

          <nav style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`emboss-btn ${activeTab === t.id ? "active" : ""}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  <Icon size={13} />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, maxWidth: 1460, width: "100%", margin: "0 auto", padding: "22px 20px 36px" }}>
        {activeTab === "dashboard" && <NoorGenX_Colorectal_Dashboard onOpenPdb={handleOpenPdb} />}
        {activeTab === "digital-twin" && <NoorGenX_Colorectal_DigitalTwin />}
        {activeTab === "structure-3d" && <NoorGenX_Colorectal_Structure3D initialPdb={selectedPdb} />}
        {activeTab === "bionemo" && <NoorGenX_Colorectal_BioNeMo onOpenPdb={handleOpenPdb} />}
        {activeTab === "mammal" && <NoorGenX_Colorectal_MAMMAL />}
        {activeTab === "ising" && <NoorGenX_Colorectal_Ising />}
        {activeTab === "full-pipeline" && <NoorGenX_Colorectal_FullPipeline />}
        {activeTab === "denovo" && <NoorGenX_Colorectal_DeNovo onOpenPdb={handleOpenPdb} />}
        {activeTab === "repurposing" && <NoorGenX_Colorectal_Repurposing />}
        {activeTab === "morphorestore" && <NoorGenX_Colorectal_MorphoRestore />}
        {activeTab === "sl-resistance" && <NoorGenX_Colorectal_SLResistance />}
        {activeTab === "wet-lab" && <NoorGenX_Colorectal_WetLab />}
        {activeTab === "evidence" && <NoorGenX_Colorectal_Evidence />}
        {activeTab === "documents" && <ColorectalDocumentsTab />}
        {activeTab === "contact" && <ColorectalContactTab />}
      </main>

      {/* Provenance Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "14px 20px",
          fontSize: 11.5,
          color: "var(--muted)",
          textAlign: "center",
        }}
      >
        {CRC_META.owner} · UEI: {CRC_META.uei} · D-U-N-S: {CRC_META.duns} ·{" "}
        <a href={`mailto:${CRC_META.contact}`}>{CRC_META.contact}</a> · Research Use Only (Not for Clinical Diagnosis)
      </footer>
    </div>
  );
}
