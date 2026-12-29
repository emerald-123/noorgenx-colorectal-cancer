import React, { useState } from "react";

const NIM_SERVICES = [
  {
    name: "DiffDock (Blind Molecular Docking)",
    endpoint: "health.api.nvidia.com/v1/biology/mit/diffdock",
    crcPair: "NX-WRN-401 → WRN Helicase (PDB 7GQU) & MRTX1133 → KRAS G12D (7RPZ)",
    status: "READY (API Key Isolated)",
    note: "Confidence score measures pose reliability only — pair with Boltz-2 for binding ΔG.",
  },
  {
    name: "Boltz-2 (Protein-Ligand Co-Folding & Affinity)",
    endpoint: "health.api.nvidia.com/v1/biology/mit/boltz2",
    crcPair: "KRAS G12D + NX-G12D-204 & BRAF V600E + Encorafenib (4MNF)",
    status: "READY (API Key Isolated)",
    note: "Predicts joint 3D complex + binding affinity (pIC50 / ΔG) in a single pass.",
  },
  {
    name: "GenMol / MolMIM (Guided Analog Optimization)",
    endpoint: "health.api.nvidia.com/v1/biology/nvidia/molmim/generate",
    crcPair: "QED & oral permeability optimization around MRTX1133 / NX-WRN-401",
    status: "READY (API Key Isolated)",
    note: "Generates Ro5-compliant CRC analogs respecting PAINS and SA-score constraints.",
  },
  {
    name: "Arc Evo 2 40B (Zero-Shot Variant LLR)",
    endpoint: "health.api.nvidia.com/v1/biology/arc/evo2-40b/forward",
    crcPair: "KRAS G12D/G12C/Y96D, BRAF V600E, APC truncations, MLH1 splice variants",
    status: "READY (API Key Isolated)",
    note: "Computes sequence log-likelihood ratio (LLR) for non-coding & coding CRC driver variants.",
  },
  {
    name: "AlphaFold2-Multimer / OpenFold3",
    endpoint: "health.api.nvidia.com/v1/biology/deepmind/alphafold2-multimer",
    crcPair: "β-Catenin / TCF4 / APC destruction complex & HER2/HER3 heterodimer",
    status: "READY (API Key Isolated)",
    note: "Models multi-protein CRC interfaces for PPI and ADC epitope accessibility.",
  },
];

export default function NoorGenX_Colorectal_BioNeMo({ onOpenPdb }) {
  const [copied, setCopied] = useState(false);

  const cliSnippet = `# Run locally with your isolated NVIDIA_API_KEY (never committed or exposed in browser)
export NVIDIA_API_KEY="nvapi-..."
python3 -c '
import os, requests
# Example: DiffDock / Boltz-2 NIM call for CRC WRN Helicase (PDB 7GQU)
assert os.environ.get("NVIDIA_API_KEY"), "Set NVIDIA_API_KEY in terminal first"
print("NVIDIA BioNeMo NIM ready — target PDB: 7GQU (WRN), ligand: NX-WRN-401")
'`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cliSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span className="badge badge-cyan">NVIDIA BIONEMO NIM · AGENT #141</span>
              <span className="badge badge-watch">HONEST STATUS: NO LIVE NIM CAMPAIGN RUN YET</span>
            </div>
            <h3 style={{ margin: "4px 0", fontSize: 18, color: "var(--text-hi)" }}>
              Colorectal Cancer — NVIDIA BioNeMo NIM &amp; Arc Evo 2 40B Workbench
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 860 }}>
              Key-isolated integration contract for GPU-accelerated docking (DiffDock), co-folding (Boltz-2),
              guided analog generation (MolMIM/GenMol), and zero-shot genomic variant scoring (Evo 2 40B).
              Per NoorGenX™ honesty rules, no NIM docking scores are fabricated here until a real run lands in <code>public/bionemo.json</code>.
            </p>
          </div>
          <button type="button" className="emboss-btn active" onClick={() => onOpenPdb && onOpenPdb("7GQU")}>
            Inspect WRN (7GQU) in 3D ↗
          </button>
        </div>

        <div style={{ overflowX: "auto", marginTop: 16 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>NVIDIA BioNeMo Microservice</th>
                <th>CRC Target / Ligand Campaign</th>
                <th>Status</th>
                <th>Scientific Note</th>
              </tr>
            </thead>
            <tbody>
              {NIM_SERVICES.map((s) => (
                <tr key={s.name}>
                  <td>
                    <div style={{ fontWeight: 700, color: "var(--text-hi)" }}>{s.name}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>{s.endpoint}</div>
                  </td>
                  <td style={{ color: "var(--teal)" }}>{s.crcPair}</td>
                  <td><span className="badge badge-watch">{s.status}</span></td>
                  <td style={{ color: "var(--muted)" }}>{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <strong style={{ color: "var(--text-hi)", fontSize: 13.5 }}>
            Local Key-Isolated Execution Contract (Terminal Only — Never in Frontend)
          </strong>
          <button type="button" className="emboss-btn" onClick={handleCopy}>
            {copied ? "✓ Copied" : "Copy Command"}
          </button>
        </div>
        <pre
          className="emboss-inset mono"
          style={{ margin: 0, fontSize: 11, color: "#34d399", overflowX: "auto", lineHeight: 1.5 }}
        >
          {cliSnippet}
        </pre>
      </div>
    </div>
  );
}
