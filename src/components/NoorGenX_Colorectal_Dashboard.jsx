import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  BDE_TARGET_MATRIX,
  CMS_SUBTYPES,
  CRC_DRIVER_FREQUENCIES,
  CRC_META,
} from "../data/colorectalData";

const badgeClass = (d) =>
  d === "GO" ? "badge badge-go" : d === "WATCH" ? "badge badge-watch" : "badge badge-nogo";

export default function NoorGenX_Colorectal_Dashboard({ onOpenPdb }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* KPI Strip */}
      <div className="grid-4">
        {[
          { label: "DENGE Registry", val: "#4 · Colorectal", sub: "Cancer — Carcinoma", color: "#2dd4bf" },
          { label: "Primary Cohort", val: "594 Patients", sub: "TCGA-COAD / TCGA-READ", color: "#38bdf8" },
          { label: "BDE GO Targets", val: "5 Validated", sub: "2 Calibrated WATCH · 1 NO-GO", color: "#34d399" },
          { label: "Fleet Footprint", val: "30 Active Agents", sub: "#140 + #149–#156 + #144 Gate", color: "#fbbf24" },
        ].map((k) => (
          <div key={k.label} className="emboss-card" style={{ padding: "16px 18px" }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase" }}>
              {k.label}
            </div>
            <div style={{ fontSize: 22, fontWeight: 900, color: k.color, marginTop: 4 }}>{k.val}</div>
            <div style={{ fontSize: 11.5, color: "var(--text)", marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Driver Mutation Chart + CMS1-4 Subtypes */}
      <div className="grid-2">
        <div className="emboss-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 15, color: "var(--text-hi)" }}>
                Colorectal Cancer Driver Alteration Landscape (%)
              </h3>
              <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {CRC_META.cohortPrimary} · Mutated Genes &amp; Biomarkers
              </div>
            </div>
            <span className="badge badge-cyan">TCGA-COAD/READ</span>
          </div>
          <div style={{ width: "100%", height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={CRC_DRIVER_FREQUENCIES} layout="vertical" margin={{ left: 14, right: 20, top: 6, bottom: 6 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis type="number" domain={[0, 100]} stroke="#8b9bb4" fontSize={11} unit="%" />
                <YAxis type="category" dataKey="gene" stroke="#cbd5e1" fontSize={11} width={96} />
                <Tooltip
                  contentStyle={{ background: "#141923", border: "1px solid rgba(45,212,191,0.35)", borderRadius: 10, fontSize: 12 }}
                />
                <Bar dataKey="pct" radius={[0, 6, 6, 0]}>
                  {CRC_DRIVER_FREQUENCIES.map((entry) => (
                    <Cell
                      key={entry.gene}
                      fill={entry.status === "GO" ? "#2dd4bf" : "#f59e0b"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="emboss-card">
          <h3 style={{ margin: "0 0 12px", fontSize: 15, color: "var(--text-hi)" }}>
            Consensus Molecular Subtypes (CMS1–CMS4)
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CMS_SUBTYPES.map((s) => (
              <div key={s.id} className="emboss-inset" style={{ padding: "11px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ color: s.color, fontSize: 13 }}>
                    {s.id} — {s.name}
                  </strong>
                  <span className="mono" style={{ fontSize: 11, color: "var(--text-hi)" }}>{s.share}</span>
                </div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 3 }}>{s.drivers}</div>
                <div style={{ fontSize: 12, color: "var(--text)", marginTop: 4 }}>{s.strategy}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BDE-MANGO GO / WATCH / NO-GO Matrix */}
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, color: "var(--text-hi)" }}>
              BDE-MANGO Colorectal Cancer Target Decision Matrix
            </h3>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
              Honest GO / WATCH / NO-GO calls calibrated against ChEMBL v34, ClinicalTrials.gov &amp; DepMap (unitless 0–100 heuristics; RUO).
            </div>
          </div>
          <span className="badge badge-go">EIS + CI Gated</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Target / Axis</th>
                <th>Alteration</th>
                <th>Decision</th>
                <th>BDE / EIS / CI</th>
                <th>Lead Modality</th>
                <th>Evidence Basis</th>
                <th>3D Ref</th>
              </tr>
            </thead>
            <tbody>
              {BDE_TARGET_MATRIX.map((row) => (
                <tr key={row.target}>
                  <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{row.target}</td>
                  <td>{row.alteration}</td>
                  <td><span className={badgeClass(row.decision)}>{row.decision}</span></td>
                  <td className="mono" style={{ color: "var(--teal)" }}>
                    {row.bdeScore} / {row.eis} / {row.ci}
                  </td>
                  <td>{row.leadModality}</td>
                  <td style={{ color: "var(--muted)" }}>{row.evidence}</td>
                  <td>
                    <button
                      type="button"
                      className="emboss-btn"
                      style={{ padding: "4px 9px", fontSize: 11 }}
                      onClick={() => onOpenPdb && onOpenPdb(row.pdb)}
                    >
                      {row.pdb}
                    </button>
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
