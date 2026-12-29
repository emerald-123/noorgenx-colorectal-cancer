import React from "react";
import { MORPHO_CANDIDATES, MORPHO_CMS4_AXES } from "../data/colorectalData";

export default function NoorGenX_Colorectal_MorphoRestore() {
  const overallMds = 75.6;
  const restorationPotential = 83.4;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <span className="badge badge-go">MORPHORESTORE-NX · AGENT #150 (v1.1.0)</span>
            <h3 style={{ margin: "8px 0 4px", fontSize: 18, color: "var(--text-hi)" }}>
              CMS4 Mesenchymal CRC / APC-Loss 5-Axis Morphogenetic Drift Profile
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 820 }}>
              Quantifies epithelial polarity collapse, hyperactive APC/Wnt signaling, and TGF-β stromal fibrosis in CMS4
              colorectal cancer to rank <strong>non-cytotoxic differentiation &amp; anti-fibrotic restoration</strong> agents.
            </p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div className="emboss-inset" style={{ textAlign: "center", minWidth: 120 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>OVERALL MDS DRIFT</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#fb7185" }}>{overallMds}/100</div>
              <div className="mono" style={{ fontSize: 10, color: "#fbbf24" }}>SEVERE (CMS4)</div>
            </div>
            <div className="emboss-inset" style={{ textAlign: "center", minWidth: 130 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>RESTORATION INDEX</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#34d399" }}>{restorationPotential}/100</div>
              <div className="mono" style={{ fontSize: 10, color: "#2dd4bf" }}>HIGH POTENTIAL</div>
            </div>
          </div>
        </div>

        {/* 5 Axis Bars */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 18 }}>
          {MORPHO_CMS4_AXES.map((a) => (
            <div key={a.axis} className="emboss-inset">
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 6 }}>
                <strong style={{ color: "var(--text-hi)" }}>{a.axis}</strong>
                <span className="mono" style={{ color: a.drift >= 80 ? "#fb7185" : "#fbbf24" }}>
                  Drift: {a.drift}/100 · Retention: {a.retention}/100
                </span>
              </div>
              <div style={{ width: "100%", height: 9, borderRadius: 99, background: "#0f131c", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${a.drift}%`,
                    height: "100%",
                    borderRadius: 99,
                    background: a.drift >= 80 ? "linear-gradient(90deg, #f59e0b, #fb7185)" : "linear-gradient(90deg, #2dd4bf, #f59e0b)",
                  }}
                />
              </div>
              <div className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>{a.genes}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Ranked Non-Cytotoxic Restoration Agents */}
      <div className="emboss-card">
        <h3 style={{ margin: "0 0 12px", fontSize: 15.5, color: "var(--text-hi)" }}>
          Top Matched Non-Cytotoxic Restoration Candidates (CMS4 CRC)
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Drug / Modulator</th>
                <th>Status</th>
                <th>Primary Target Axis</th>
                <th>Restoration Score</th>
                <th>Cosine</th>
                <th>Cytotoxicity</th>
              </tr>
            </thead>
            <tbody>
              {MORPHO_CANDIDATES.map((c) => (
                <tr key={c.name}>
                  <td className="mono" style={{ fontWeight: 700, color: "var(--teal)" }}>#{c.rank}</td>
                  <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{c.name}</td>
                  <td><span className="badge badge-cyan">{c.status}</span></td>
                  <td>{c.axis}</td>
                  <td className="mono" style={{ color: "#34d399", fontWeight: 700 }}>{c.score}/100</td>
                  <td className="mono">{c.cosine}</td>
                  <td><span className="badge badge-go">{c.tox}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
