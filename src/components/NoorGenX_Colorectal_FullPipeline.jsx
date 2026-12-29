import React from "react";

const STAGES = [
  { step: "Stage 1 · Disease Profile", agent: "#140 · #108", status: "COMPLETE", output: "DENGE #4 Colorectal Cancer · CMS1–CMS4 · TCGA-COAD/READ (n=594)" },
  { step: "Stage 2 · Target & SL Discovery", agent: "#55 · #135", status: "COMPLETE", output: "5 GO (PD-1, BRAF+EGFR, KRAS G12C, HER2, WRN SL) · 2 WATCH · 1 NO-GO" },
  { step: "Stage 3 · RDKit De Novo & ADMET", agent: "#25 · #45 · #91", status: "COMPLETE", output: "8 RDKit-verified SMILES/Formulae/2D SVGs (0 PAINS) + MAMMAL DTI/ADMET" },
  { step: "Stage 4 · FDA Drug Repurposing", agent: "#4 · #140", status: "COMPLETE", output: "8 FDA-approved CRC repurposed drugs (Aspirin, Celecoxib, Niclosamide, Metformin, Pirfenidone...)" },
  { step: "Stage 5 · 3D Structure & BioNeMo", agent: "#27 · #141", status: "COMPLETE", output: "6 live RCSB PDBs via 3Dmol.js (8AZV, 4MNF, 7GQU, 3PP0, 4E26, 2J1X) + NIM contract" },
  { step: "Stage 6 · Digital Twin & Ising", agent: "#143 · #150", status: "COMPLETE", output: "2-Stage Simeoni-Bateman PK/PD back-test + Ising QUBO synergy + CMS4 MorphoRestore-NX" },
  { step: "Stage 7 · Literature & Clinical Trials", agent: "#2 · #133 · #134", status: "COMPLETE", output: "Clickable NCTs (BEACON, CodeBreaK 300, KEYNOTE-177, DESTINY-CRC02, HRO761, MRTX1133)" },
  { step: "Stage 8 · Master Dossier & #144 Gate", agent: "#144 · #151 · #154", status: "COMPLETE", output: "Target Decoder .xlsx, Validation Note .docx, Manuscript .docx, 10-Slide Deck .pdf, CITATION.cff" },
];

export default function NoorGenX_Colorectal_FullPipeline() {
  const handleExportManifest = () => {
    const payload = {
      platform: "NoorGenX Colorectal Cancer Intelligence (colon.noorgenx.com)",
      dengeId: 4,
      access: "100% Free Open Access (Research Use Only)",
      stages: STAGES,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "NoorGenX_Colorectal_8Stage_FullPipeline_Manifest.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="emboss-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
        <div>
          <span className="badge badge-go">8-STAGE BDE-MANGO UNIVERSAL PIPELINE · AGENT #140</span>
          <h3 style={{ margin: "8px 0 4px", fontSize: 18, color: "var(--text-hi)" }}>
            Colorectal Cancer — End-to-End Full Pipeline Provenance
          </h3>
          <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
            Traces every computational stage from DENGE #4 disease classification to auditable deliverables and `#144` exit-gate verification.
          </div>
        </div>
        <button type="button" className="emboss-btn active" onClick={handleExportManifest}>
          Export Pipeline Manifest (.JSON)
        </button>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Pipeline Stage</th>
              <th>Owning Agents</th>
              <th>Status</th>
              <th>Verified Artifact / Output</th>
            </tr>
          </thead>
          <tbody>
            {STAGES.map((s) => (
              <tr key={s.step}>
                <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{s.step}</td>
                <td className="mono" style={{ color: "var(--cyan)" }}>{s.agent}</td>
                <td><span className="badge badge-go">{s.status}</span></td>
                <td style={{ color: "var(--text)" }}>{s.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
