import React, { useMemo, useState } from "react";

// 6 CRC Signaling Nodes for Ising Spin-System / QUBO Combination Optimization
const NODES = [
  { id: "mapk", label: "MAPK (KRAS/BRAF)", h: -0.9 },
  { id: "egfr", label: "EGFR / RTK Rebound", h: -0.8 },
  { id: "wnt", label: "APC / Wnt-β-Catenin", h: -0.85 },
  { id: "wrn", label: "WRN / MSI-H Repair", h: -0.75 },
  { id: "tgfb", label: "TGF-β / CMS4 EMT", h: -0.7 },
  { id: "pd1", label: "PD-1 / Immune Escape", h: -0.8 },
];

// Epistatic coupling J_ij (negative = synergistic co-blockade reduces Hamiltonian energy)
const COUPLINGS = [
  { a: "mapk", b: "egfr", j: -1.35, note: "Dual BRAF/KRAS + EGFR suppresses colon RTK feedback (BEACON / CodeBreaK 300)." },
  { a: "wnt", b: "tgfb", j: -1.10, note: "Wnt + ALK5/TGFBR1 co-modulation reverses CMS4 mesenchymal drift (MorphoRestore-NX)." },
  { a: "wrn", b: "pd1", j: -0.95, note: "WRN-induced DNA breaks amplify cGAS-STING + PD-1 neoantigen immunity in MSI-H." },
  { a: "mapk", b: "tgfb", j: -0.55, note: "MAPK blockade + anti-fibrotic curbs EMT bypass resistance." },
];

export default function NoorGenX_Colorectal_Ising() {
  const [spins, setSpins] = useState({
    mapk: 1,
    egfr: 1,
    wnt: 0,
    wrn: 0,
    tgfb: 0,
    pd1: 0,
  });

  const toggleSpin = (id) => setSpins((prev) => ({ ...prev, [id]: prev[id] === 1 ? 0 : 1 }));

  const energy = useMemo(() => {
    let e = 0;
    const active = [];
    for (const n of NODES) {
      if (spins[n.id] === 1) {
        e += n.h;
        active.push(n.label);
      }
    }
    const activePairs = [];
    for (const c of COUPLINGS) {
      if (spins[c.a] === 1 && spins[c.b] === 1) {
        e += c.j;
        activePairs.push(c);
      }
    }
    // Toxicity penalty if >3 pathways inhibited simultaneously
    const toxPenalty = active.length > 3 ? (active.length - 3) * 1.4 : 0;
    const total = Number((e + toxPenalty).toFixed(2));
    return { total, active, activePairs, toxPenalty: Number(toxPenalty.toFixed(2)) };
  }, [spins]);

  const applyPreset = (preset) => setSpins(preset);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <span className="badge badge-purple">ISING SPIN-SYSTEM / QUBO COMBINATION OPTIMIZER</span>
            <h3 style={{ margin: "8px 0 4px", fontSize: 18, color: "var(--text-hi)" }}>
              CRC Epistatic Pathway Hamiltonian: H(s) = Σ hᵢsᵢ + Σ Jᵢⱼsᵢsⱼ + λ·Tox
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 820 }}>
              Toggle pathway inhibitions (sᵢ ∈ &#123;0, 1&#125;) to inspect synergistic energy minima while penalizing
              multi-drug overlapping toxicity (&gt;3 simultaneous pathways). Lower energy = stronger rational synergy.
            </p>
          </div>
          <div className="emboss-inset" style={{ textAlign: "center", minWidth: 160 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>HAMILTONIAN ENERGY H(s)</div>
            <div style={{ fontSize: 26, fontWeight: 900, color: energy.total <= -2.5 ? "#34d399" : "#fbbf24" }}>
              {energy.total}
            </div>
            <div className="mono" style={{ fontSize: 10, color: energy.toxPenalty > 0 ? "#fb7185" : "#2dd4bf" }}>
              Tox Penalty: +{energy.toxPenalty}
            </div>
          </div>
        </div>

        {/* Presets */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          <button
            type="button"
            className="emboss-btn"
            onClick={() => applyPreset({ mapk: 1, egfr: 1, wnt: 0, wrn: 0, tgfb: 0, pd1: 0 })}
          >
            Preset: BEACON / CodeBreaK (MAPK+EGFR)
          </button>
          <button
            type="button"
            className="emboss-btn"
            onClick={() => applyPreset({ mapk: 0, egfr: 0, wnt: 1, wrn: 0, tgfb: 1, pd1: 0 })}
          >
            Preset: CMS4 MorphoRestore (Wnt+TGF-β)
          </button>
          <button
            type="button"
            className="emboss-btn"
            onClick={() => applyPreset({ mapk: 0, egfr: 0, wnt: 0, wrn: 1, tgfb: 0, pd1: 1 })}
          >
            Preset: MSI-H Synergy (WRN+PD-1)
          </button>
        </div>

        {/* Interactive Spin Nodes */}
        <div className="grid-3" style={{ marginTop: 16 }}>
          {NODES.map((n) => {
            const on = spins[n.id] === 1;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => toggleSpin(n.id)}
                className={`emboss-btn ${on ? "active" : ""}`}
                style={{ justifyContent: "space-between", padding: "12px 14px", width: "100%" }}
              >
                <span>{n.label}</span>
                <span className="mono">{on ? "ON (s=1)" : "OFF (s=0)"}</span>
              </button>
            );
          })}
        </div>

        {/* Active Synergistic Couplings */}
        <div className="emboss-inset" style={{ marginTop: 16 }}>
          <strong style={{ color: "var(--text-hi)", fontSize: 13 }}>
            Active Synergistic Couplings (Jᵢⱼ &lt; 0): {energy.activePairs.length}
          </strong>
          {energy.activePairs.length === 0 ? (
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>
              No coupled pathway pair active yet — toggle a synergistic pair (e.g., MAPK + EGFR or Wnt + TGF-β).
            </div>
          ) : (
            <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 12, color: "var(--text)", lineHeight: 1.55 }}>
              {energy.activePairs.map((p) => (
                <li key={`${p.a}-${p.b}`}>
                  <strong style={{ color: "#34d399" }}>J = {p.j}</strong> — {p.note}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
