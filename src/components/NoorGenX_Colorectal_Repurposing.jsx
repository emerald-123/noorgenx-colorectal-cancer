import React, { useMemo, useState } from "react";
import { CRC_REPURPOSING_DRUGS } from "../data/crcRepurposingDrugs";

export default function NoorGenX_Colorectal_Repurposing() {
  const [filter, setFilter] = useState("ALL");
  const [copiedId, setCopiedId] = useState(null);

  const visible = useMemo(() => {
    if (filter === "GO") return CRC_REPURPOSING_DRUGS.filter((d) => d.bdeCall === "GO");
    if (filter === "WATCH") return CRC_REPURPOSING_DRUGS.filter((d) => d.bdeCall === "WATCH");
    return CRC_REPURPOSING_DRUGS;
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
    const hdr = ["ID", "Drug", "Original_FDA_Indication", "CRC_Target", "CMS_Subtype", "BDE_Call", "Repurposing_Score", "Evidence_Tier", "NCT", "ChEMBL_ID", "Formula", "MW", "cLogP", "QED", "Ro5", "Canonical_SMILES"];
    const rows = CRC_REPURPOSING_DRUGS.map((d) => [
      d.id, d.name, d.originalIndication, d.crcTarget, d.cmsSubtype, d.bdeCall,
      d.repurposingScore, d.evidenceTier, d.nct || "Preclinical", d.chemblId,
      d.formula, d.mw, d.clogp, d.qed, d.ro5Status, d.smiles,
    ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const csv = [hdr.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "NoorGenX_Colorectal_FDA_Repurposing_Library.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span className="badge badge-go">8 FDA-APPROVED REPURPOSED DRUGS</span>
              <span className="badge badge-cyan">RDKIT SMILES &amp; FORMULAE</span>
              <span className="badge badge-watch">OFF-LABEL RESEARCH USE ONLY (RUO)</span>
            </div>
            <h3 style={{ margin: "4px 0", fontSize: 18, color: "var(--text-hi)" }}>
              Colorectal Cancer Drug Repurposing Library
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 860 }}>
              Curated FDA-approved drugs mapped to Colorectal Cancer targets and CMS1–CMS4 subtypes (PIK3CA/COX-2, APC/Wnt,
              CMS3 metabolic KRAS, CMS4 TGF-β/EMT) with RDKit-verified SMILES, molecular formulae, 2D depictions, and clickable ClinicalTrials.gov NCT anchors.
            </p>
          </div>
          <button type="button" className="emboss-btn active" onClick={handleExportCsv}>
            Export Repurposing (.CSV)
          </button>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          {[
            { id: "ALL", label: `All Repurposed (${CRC_REPURPOSING_DRUGS.length})` },
            { id: "GO", label: "Phase 3 Backed GO (2)" },
            { id: "WATCH", label: "Calibrated WATCH (6)" },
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

      <div className="grid-2">
        {visible.map((d) => (
          <div key={d.id} className="emboss-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
              <div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                  <span className="badge badge-cyan">{d.id}</span>
                  <span className={d.bdeCall === "GO" ? "badge badge-go" : "badge badge-watch"}>
                    {d.bdeCall} · {d.repurposingScore}/100
                  </span>
                  <span className="badge badge-purple">{d.cmsSubtype}</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "var(--text-hi)" }}>{d.name}</div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 2 }}>
                  <strong>Original FDA Use:</strong> {d.originalIndication}
                </div>
                <div className="mono" style={{ fontSize: 11, color: "var(--teal)", marginTop: 2 }}>
                  CRC Target: {d.crcTarget}
                </div>
              </div>
              {d.nct ? (
                <a
                  href={`https://clinicaltrials.gov/study/${d.nct}`}
                  target="_blank"
                  rel="noreferrer"
                  className="emboss-btn"
                  style={{ padding: "5px 10px", fontSize: 11 }}
                >
                  🔗 {d.nct} ↗
                </a>
              ) : (
                <span className="badge badge-watch">Preclinical</span>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "minmax(170px, 225px) 1fr", gap: 12, alignItems: "center" }}>
              <div
                className="emboss-inset"
                style={{ padding: 6, display: "flex", justifyContent: "center", alignItems: "center", minHeight: 150 }}
                dangerouslySetInnerHTML={{ __html: d.svg2d }}
              />
              <div className="emboss-inset" style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11.5 }}>
                <div>
                  <span style={{ color: "var(--muted)" }}>Formula: </span>
                  <strong className="mono" style={{ color: "#38bdf8", fontSize: 13 }}>{d.formula}</strong>
                </div>
                <div className="mono" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, color: "var(--text)" }}>
                  <span>MW: <strong>{d.mw} Da</strong></span>
                  <span>cLogP: <strong>{d.clogp}</strong></span>
                  <span>TPSA: <strong>{d.tpsa} Å²</strong></span>
                  <span>QED: <strong style={{ color: "#34d399" }}>{d.qed}</strong></span>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                  <span className={d.ro5Status === "Ro5 PASS" ? "badge badge-go" : "badge badge-watch"}>{d.ro5Status}</span>
                  <span className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>{d.chemblId}</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>{d.evidenceTier}</div>
              </div>
            </div>

            <div className="emboss-inset" style={{ padding: "9px 12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span className="mono" style={{ fontSize: 10, color: "var(--teal)", fontWeight: 700 }}>
                  CANONICAL SMILES (RDKIT)
                </span>
                <button
                  type="button"
                  className="emboss-btn"
                  style={{ padding: "3px 9px", fontSize: 10.5 }}
                  onClick={() => handleCopy(d.id, d.smiles)}
                >
                  {copiedId === d.id ? "✓ Copied" : "Copy SMILES"}
                </button>
              </div>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-hi)", wordBreak: "break-all" }}>
                {d.smiles}
              </div>
            </div>

            <div style={{ fontSize: 11.8, color: "var(--muted)", lineHeight: 1.45 }}>{d.mechanism}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
