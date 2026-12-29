import React, { useMemo, useState } from "react";
import { CRC_DENOVO_MOLECULES } from "../data/crcDeNovoMolecules";

export default function NoorGenX_Colorectal_DeNovo({ onOpenPdb }) {
  const [filter, setFilter] = useState("ALL");
  const [copiedId, setCopiedId] = useState(null);

  const visible = useMemo(() => {
    if (filter === "REF") return CRC_DENOVO_MOLECULES.filter((m) => !m.id.startsWith("NX-"));
    if (filter === "DENOVO") return CRC_DENOVO_MOLECULES.filter((m) => m.id.startsWith("NX-"));
    return CRC_DENOVO_MOLECULES;
  }, [filter]);

  const handleCopy = async (id, smiles) => {
    try {
      await navigator.clipboard.writeText(smiles);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleExportCsv = () => {
    const hdr = ["ID", "Name", "Type", "Target", "BDE_Call", "ChEMBL_ID", "Formula", "MW", "cLogP", "TPSA", "HBD", "HBA", "QED", "Ro5_Status", "PAINS", "Canonical_SMILES"];
    const rows = CRC_DENOVO_MOLECULES.map((m) => [
      m.id, m.name, m.type, m.target, m.bdeCall, m.chemblId, m.formula,
      m.mw, m.clogp, m.tpsa, m.hbd, m.hba, m.qed, m.ro5Status, m.pains, m.smiles,
    ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const csv = [hdr.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "NoorGenX_Colorectal_DeNovo_SMILES_Library.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const clean = CRC_DENOVO_MOLECULES.map(({ svg2d, ...rest }) => rest);
    const blob = new Blob([JSON.stringify({ platform: "colon.noorgenx.com", verifiedBy: "RDKit", molecules: clean }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "NoorGenX_Colorectal_DeNovo_SMILES_Library.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Header & Controls */}
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span className="badge badge-go">RDKIT VERIFIED · 0 PAINS</span>
              <span className="badge badge-cyan">AGENTS #25 · #45 · #46 · #91</span>
              <span className="badge badge-watch">RESEARCH USE ONLY (RUO)</span>
            </div>
            <h3 style={{ margin: "4px 0", fontSize: 18, color: "var(--text-hi)" }}>
              Colorectal Cancer De Novo Lab — Canonical SMILES, Molecular Formulae &amp; 2D Structures
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 860 }}>
              Every SMILES string, molecular formula, Lipinski/QED descriptor, and 2D structure below is computed and verified
              via <strong>RDKit</strong>. FDA/clinical comparators are clearly separated from untested <em>de novo</em> computational concepts.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="emboss-btn active" onClick={handleExportCsv}>
              Export Library (.CSV)
            </button>
            <button type="button" className="emboss-btn" onClick={handleExportJson}>
              Export (.JSON)
            </button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          {[
            { id: "ALL", label: `All Molecules (${CRC_DENOVO_MOLECULES.length})` },
            { id: "REF", label: "FDA & Clinical References (5)" },
            { id: "DENOVO", label: "De Novo Computational Concepts (3)" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className={`emboss-btn ${filter === f.id ? "active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Molecule Cards Grid */}
      <div className="grid-2">
        {visible.map((m) => (
          <div key={m.id} className="emboss-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
              <div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                  <span className="badge badge-cyan">{m.id}</span>
                  <span className={m.bdeCall === "GO" ? "badge badge-go" : "badge badge-watch"}>{m.bdeCall}</span>
                  <span className="badge badge-purple">{m.pains}</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "var(--text-hi)" }}>{m.name}</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--teal)", marginTop: 2 }}>
                  {m.target} · {m.type}
                </div>
              </div>
              <button
                type="button"
                className="emboss-btn"
                style={{ padding: "5px 10px", fontSize: 11 }}
                onClick={() => onOpenPdb && onOpenPdb(m.pdb)}
              >
                3D PDB {m.pdb}
              </button>
            </div>

            {/* 2D RDKit Structure + Formula & Descriptors */}
            <div style={{ display: "grid", gridTemplateColumns: "minmax(180px, 240px) 1fr", gap: 12, alignItems: "center" }}>
              <div
                className="emboss-inset"
                style={{ padding: 6, display: "flex", justifyContent: "center", alignItems: "center", minHeight: 165 }}
                dangerouslySetInnerHTML={{ __html: m.svg2d }}
              />
              <div className="emboss-inset" style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11.5 }}>
                <div>
                  <span style={{ color: "var(--muted)" }}>Chemical Formula: </span>
                  <strong className="mono" style={{ color: "#38bdf8", fontSize: 13 }}>{m.formula}</strong>
                </div>
                <div className="mono" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, color: "var(--text)" }}>
                  <span>MW: <strong>{m.mw} Da</strong></span>
                  <span>cLogP: <strong>{m.clogp}</strong></span>
                  <span>TPSA: <strong>{m.tpsa} Å²</strong></span>
                  <span>QED: <strong style={{ color: "#34d399" }}>{m.qed}</strong></span>
                  <span>HBD/HBA: <strong>{m.hbd}/{m.hba}</strong></span>
                  <span>RotB: <strong>{m.rotatableBonds}</strong></span>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 2 }}>
                  <span className={m.ro5Violations === 0 ? "badge badge-go" : "badge badge-watch"}>{m.ro5Status}</span>
                  <span className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>{m.chemblId}</span>
                </div>
              </div>
            </div>

            {/* Canonical SMILES Box */}
            <div className="emboss-inset" style={{ padding: "10px 12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span className="mono" style={{ fontSize: 10, color: "var(--teal)", fontWeight: 700 }}>
                  CANONICAL SMILES (RDKIT)
                </span>
                <button
                  type="button"
                  className="emboss-btn"
                  style={{ padding: "3px 9px", fontSize: 10.5 }}
                  onClick={() => handleCopy(m.id, m.smiles)}
                >
                  {copiedId === m.id ? "✓ Copied" : "Copy SMILES"}
                </button>
              </div>
              <div
                className="mono"
                style={{ fontSize: 11, color: "var(--text-hi)", wordBreak: "break-all", lineHeight: 1.45 }}
              >
                {m.smiles}
              </div>
            </div>

            <div style={{ fontSize: 11.8, color: "var(--muted)", lineHeight: 1.45 }}>{m.rationale}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
