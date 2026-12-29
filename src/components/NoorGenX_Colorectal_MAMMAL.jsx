import React, { useState } from "react";

const MAMMAL_TASKS = [
  {
    id: "dti",
    task: "Drug–Target Interaction (DTI)",
    inputModalities: "Protein Sequence (FASTA) + Canonical SMILES",
    crcBenchmarks: [
      { pair: "Encorafenib ↔ BRAF V600E", score: "0.94 (High Affinity)", admet: "Oral · CYP3A4 substrate · 0 PAINS", call: "GO" },
      { pair: "Sotorasib ↔ KRAS p.G12C", score: "0.91 (Covalent Switch-II)", admet: "Oral · High plasma binding · 0 PAINS", call: "GO" },
      { pair: "Tucatinib ↔ ERBB2 (HER2)", score: "0.92 (Selective TKI)", admet: "Oral · CNS penetrant · 0 PAINS", call: "GO" },
      { pair: "NX-WRN-401 ↔ WRN Helicase", score: "0.83 (In-Silico Concept)", admet: "Ro5 PASS · QED 0.778 · Untested", call: "WATCH" },
      { pair: "MRTX1133 ↔ KRAS p.G12D", score: "0.87 (Non-Covalent)", admet: "bRo5 (MW 614) · Oral PK watch", call: "WATCH" },
    ],
  },
  {
    id: "admet",
    task: "Multi-Task ADMET & Safety Profiling",
    inputModalities: "Canonical SMILES + Target Tissue Context",
    crcBenchmarks: [
      { pair: "Aspirin (PIK3CA CRC)", score: "HIA 98% · BBB+ · GI bleed watch", admet: "Approved · Well-characterized PK", call: "GO" },
      { pair: "Celecoxib (APC / Stage III)", score: "HIA 96% · CYP2C9 · CV risk monitor", admet: "Approved · Selective COX-2", call: "GO" },
      { pair: "Niclosamide (APC/Wnt)", score: "Low oral bioavailability (<10%)", admet: "Needs enteric/nano formulation", call: "WATCH" },
      { pair: "Galunisertib (CMS4 ALK5)", score: "Ro5 PASS · Cardiac valve monitor", admet: "Intermittent dosing schedule", call: "WATCH" },
      { pair: "Itraconazole (Hh/VEGFR2)", score: "Strong CYP3A4 inhibitor (DDI #36)", admet: "Check co-meds (irinotecan/statins)", call: "WATCH" },
    ],
  },
];

export default function NoorGenX_Colorectal_MAMMAL() {
  const [activeTask, setActiveTask] = useState("dti");
  const current = MAMMAL_TASKS.find((t) => t.id === activeTask) || MAMMAL_TASKS[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span className="badge badge-purple">BIOMED MULTI-MODAL FOUNDATION (MAMMAL)</span>
              <span className="badge badge-cyan">PROTEIN + SMILES + ADMET</span>
              <span className="badge badge-watch">COMPUTATIONAL PRIOR (RUO)</span>
            </div>
            <h3 style={{ margin: "4px 0", fontSize: 18, color: "var(--text-hi)" }}>
              MAMMAL — Multi-Modal Colorectal Cancer DTI &amp; ADMET Matrix
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 860 }}>
              Jointly encodes CRC protein sequences (BRAF, KRAS, HER2, WRN) and RDKit-verified SMILES strings to
              triangulate binding likelihood, CYP450/DDI liabilities, and formulation gaps before wet-lab synthesis.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {MAMMAL_TASKS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`emboss-btn ${activeTask === t.id ? "active" : ""}`}
                onClick={() => setActiveTask(t.id)}
              >
                {t.task}
              </button>
            ))}
          </div>
        </div>

        <div className="mono" style={{ fontSize: 11, color: "var(--teal)", marginTop: 12 }}>
          Modalities: {current.inputModalities}
        </div>

        <div style={{ overflowX: "auto", marginTop: 12 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>CRC Drug / Target Pair</th>
                <th>Multi-Modal Score / Profile</th>
                <th>ADMET / DDI &amp; Formulation Note</th>
                <th>BDE Gate</th>
              </tr>
            </thead>
            <tbody>
              {current.crcBenchmarks.map((row) => (
                <tr key={row.pair}>
                  <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{row.pair}</td>
                  <td className="mono" style={{ color: "var(--cyan)" }}>{row.score}</td>
                  <td style={{ color: "var(--muted)" }}>{row.admet}</td>
                  <td>
                    <span className={row.call === "GO" ? "badge badge-go" : "badge badge-watch"}>
                      {row.call}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
