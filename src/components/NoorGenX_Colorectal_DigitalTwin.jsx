import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  COHORT_REGISTRY,
  TWIN_ARCHETYPES,
  TWIN_BACKTEST,
  TWIN_CAVEATS,
  TWIN_REGIMENS,
  simulateCrcTwin,
} from "../data/colorectalData";

export default function NoorGenX_Colorectal_DigitalTwin() {
  const [archetypeId, setArchetypeId] = useState("braf_v600e");
  const [regimenId, setRegimenId] = useState("enco_cetux");

  const sim = useMemo(() => simulateCrcTwin(archetypeId, regimenId, 42), [archetypeId, regimenId]);

  const ranked = useMemo(() => {
    return TWIN_REGIMENS.map((r) => simulateCrcTwin(archetypeId, r.id, 42)).sort(
      (a, b) => b.reductionPct - a.reductionPct
    );
  }, [archetypeId]);

  const handleExportJson = () => {
    const payload = {
      platform: "NoorGenX Colorectal Cancer Digital Twin (colon.noorgenx.com)",
      disclaimer: "RESEARCH USE ONLY — model-driven simulation, not clinical advice",
      archetype: sim.arch,
      regimen: sim.reg,
      k2: sim.k2,
      cMax: sim.cMax,
      massReductionPct: sim.reductionPct,
      headToHeadRanking: ranked.map((r, i) => ({ rank: i + 1, regimen: r.reg.name, massReductionPct: r.reductionPct })),
      caveats: TWIN_CAVEATS,
      generatedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NoorGenX_CRC_DigitalTwin_${archetypeId}_${regimenId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stage 1 Header + Plain-Language Help */}
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <span className="badge badge-cyan">UNIFIED 2-STAGE DIGITAL TWIN · AGENT #143</span>
            <h3 style={{ margin: "8px 0 4px", fontSize: 18, color: "var(--text-hi)" }}>
              Stage 1: In-Silico CRC Archetype × Regimen Simulator (Simeoni TGI + Bateman PK)
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 820 }}>
              <strong>How to read this:</strong> Select a real Colorectal Cancer mutation archetype and therapy regimen.
              Efficacy lives strictly in the <code>K2[regimen][archetype]</code> interaction matrix — reproducing published
              first-line rank ordering (KEYNOTE-177, BEACON CRC, CodeBreaK 300).
            </p>
          </div>
          <button type="button" className="emboss-btn active" onClick={handleExportJson}>
            Export RUO Twin JSON
          </button>
        </div>

        {/* Selectors */}
        <div className="grid-2" style={{ marginTop: 16 }}>
          <div className="emboss-inset">
            <div className="mono" style={{ fontSize: 10.5, color: "var(--teal)", marginBottom: 8 }}>
              1. SELECT CRC MUTATION ARCHETYPE
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {TWIN_ARCHETYPES.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className={`emboss-btn ${archetypeId === a.id ? "active" : ""}`}
                  onClick={() => setArchetypeId(a.id)}
                >
                  {a.label}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 10 }}>
              <strong>{sim.arch.prevalence}:</strong> {sim.arch.notes}
            </div>
          </div>

          <div className="emboss-inset">
            <div className="mono" style={{ fontSize: 10.5, color: "var(--cyan)", marginBottom: 8 }}>
              2. SELECT THERAPY REGIMEN
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {TWIN_REGIMENS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`emboss-btn ${regimenId === r.id ? "active" : ""}`}
                  onClick={() => setRegimenId(r.id)}
                >
                  {r.name}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 10 }}>
              Class: <strong>{sim.reg.drugClass}</strong> · Dose: {sim.reg.doseMg} mg · Cmax: {sim.cMax} mg/L · k2: {sim.k2}
            </div>
          </div>
        </div>

        {/* Curve + Head-to-Head Ranking */}
        <div className="grid-2" style={{ marginTop: 18 }}>
          <div className="emboss-inset">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <strong style={{ color: "var(--text-hi)", fontSize: 13 }}>
                42-Day Tumor Burden Trajectory (% of Baseline)
              </strong>
              <span className={sim.reductionPct > 25 ? "badge badge-go" : "badge badge-watch"}>
                {sim.reductionPct >= 0 ? `-${sim.reductionPct}%` : `+${Math.abs(sim.reductionPct)}%`} Mass Change
              </span>
            </div>
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <LineChart data={sim.series} margin={{ left: 0, right: 16, top: 8, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="day" stroke="#8b9bb4" fontSize={11} unit="d" />
                  <YAxis stroke="#8b9bb4" fontSize={11} unit="%" />
                  <Tooltip
                    contentStyle={{ background: "#141923", border: "1px solid rgba(56,189,248,0.35)", borderRadius: 10, fontSize: 12 }}
                  />
                  <Line type="monotone" dataKey="burdenPct" stroke="#2dd4bf" strokeWidth={2.5} dot={false} name="Tumor Burden %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="emboss-inset">
            <strong style={{ color: "var(--text-hi)", fontSize: 13, display: "block", marginBottom: 10 }}>
              Head-to-Head Ranked Regimens for {sim.arch.label}
            </strong>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Regimen</th>
                  <th>k2</th>
                  <th>42d Mass Shift</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map((r, i) => (
                  <tr key={r.reg.id}>
                    <td className="mono" style={{ color: i === 0 ? "#fbbf24" : "var(--muted)", fontWeight: 700 }}>
                      {i === 0 ? "★ #1" : `#${i + 1}`}
                    </td>
                    <td style={{ fontWeight: i === 0 ? 700 : 400, color: i === 0 ? "var(--text-hi)" : "var(--text)" }}>
                      {r.reg.name}
                    </td>
                    <td className="mono">{r.k2}</td>
                    <td className="mono" style={{ color: r.reductionPct > 20 ? "#34d399" : "#fb7185" }}>
                      {r.reductionPct >= 0 ? `-${r.reductionPct}%` : `+${Math.abs(r.reductionPct)}%`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Back-test + Mandatory Caveats */}
        <div className="grid-2" style={{ marginTop: 16 }}>
          <div className="emboss-inset">
            <strong style={{ color: "var(--text-hi)", fontSize: 13, display: "block", marginBottom: 8 }}>
              Validation Back-Test vs. Published Clinical Trials
            </strong>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Archetype</th>
                  <th>Model #1</th>
                  <th>Trial Benchmark</th>
                  <th>Concordance</th>
                </tr>
              </thead>
              <tbody>
                {TWIN_BACKTEST.map((b) => (
                  <tr key={b.archetype}>
                    <td style={{ fontWeight: 700 }}>{b.archetype}</td>
                    <td>{b.topModel}</td>
                    <td style={{ color: "var(--muted)" }}>{b.trial} · {b.trialOrr}</td>
                    <td>
                      <span className={b.status === "Rank Match" ? "badge badge-go" : "badge badge-watch"}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="emboss-inset" style={{ borderColor: "rgba(245,158,11,0.35)", background: "rgba(245,158,11,0.06)" }}>
            <strong style={{ color: "#fbbf24", fontSize: 12.5, display: "block", marginBottom: 8 }}>
              Mandatory Model Disclosure (Verbatim Caveats)
            </strong>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: "var(--text)", lineHeight: 1.55 }}>
              {TWIN_CAVEATS.map((c, idx) => (
                <li key={idx} style={{ marginBottom: 6 }}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Stage 2: Cohort Scale-Up Registry */}
      <div className="emboss-card">
        <span className="badge badge-go">STAGE 2 · COHORT DATABASE REGISTRY</span>
        <h3 style={{ margin: "8px 0 6px", fontSize: 16, color: "var(--text-hi)" }}>
          Colorectal Cancer Cohort Scale-Up Roadmap (TCGA-COAD/READ → AACR GENIE)
        </h3>
        <div className="grid-4" style={{ marginTop: 12 }}>
          {COHORT_REGISTRY.map((c) => (
            <div key={c.name} className="emboss-inset">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                <strong style={{ fontSize: 12.5, color: "var(--text-hi)" }}>{c.name}</strong>
                <span className={c.status === "LIVE" ? "badge badge-go" : "badge badge-watch"}>{c.status}</span>
              </div>
              <div className="mono" style={{ fontSize: 13, color: "var(--teal)", marginTop: 6, fontWeight: 700 }}>
                {c.count}
              </div>
              <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 4 }}>{c.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
