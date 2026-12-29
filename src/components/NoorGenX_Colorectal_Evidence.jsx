import React from "react";
import { CRC_TRIALS, EVIDENCE_SOURCES } from "../data/colorectalData";

const VALIDATION_STAGES = [
  { stage: "1. Computational (In-Silico)", status: "COMPLETE", detail: "BDE-MANGO scoring, 2-Stage Digital Twin, CMS4 MorphoRestore-NX, ChEMBL v34 concordance." },
  { stage: "2. Wet-Lab Biochemical", status: "READY", detail: "WRN helicase & KRAS G12D CRO SOW packaged (Agent #152)." },
  { stage: "3. In-Vitro / 3D PDO Organoid", status: "PLANNED", detail: "Isogenic MSI-H/MSS panel & CMS4 colon organoid polarity assay." },
  { stage: "4. External / Peer Review", status: "PLANNED", detail: "Zenodo DOI Technical Note + JCIM/Cancers manuscript submission." },
];

export default function NoorGenX_Colorectal_Evidence() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Panel A: Data-Source Provenance (rev 37 Link-Activation Protocol) */}
      <div className="emboss-card">
        <span className="badge badge-go">PANEL A · DATA-SOURCE PROVENANCE (REV 37 LINK-ACTIVATED)</span>
        <h3 style={{ margin: "8px 0 10px", fontSize: 16, color: "var(--text-hi)" }}>
          Auditable Sources &amp; Verification Links
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Version</th>
                <th>Verified</th>
                <th>Status</th>
                <th>Direct Link / Scope</th>
                <th>How to Verify</th>
              </tr>
            </thead>
            <tbody>
              {EVIDENCE_SOURCES.map((s) => (
                <tr key={s.name}>
                  <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{s.name}</td>
                  <td className="mono">{s.version}</td>
                  <td className="mono">{s.date}</td>
                  <td>
                    <span className={s.status === "LIVE" ? "badge badge-go" : "badge badge-watch"}>
                      {s.status}
                    </span>
                  </td>
                  <td>
                    {s.href ? (
                      <a href={s.href} target="_blank" rel="noreferrer" className="mono" style={{ fontSize: 11.5 }}>
                        🔗 {s.url} ↗
                      </a>
                    ) : (
                      <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                        🔒 {s.url} (internal — no external link)
                      </span>
                    )}
                  </td>
                  <td style={{ color: "var(--muted)" }}>{s.verify}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Panel B: Open BDE-MANGO Scoring Method */}
      <div className="emboss-card">
        <span className="badge badge-cyan">PANEL B · OPEN BDE-MANGO SCORING METHOD &amp; THRESHOLDS</span>
        <h3 style={{ margin: "8px 0 8px", fontSize: 16, color: "var(--text-hi)" }}>
          Transparent GO / WATCH / NO-GO Decision Thresholds
        </h3>
        <div className="grid-3">
          <div className="emboss-inset">
            <span className="badge badge-go">GO (&gt;= 80 / 100)</span>
            <p style={{ fontSize: 12, color: "var(--text)", marginTop: 8, marginBottom: 0 }}>
              Multi-channel evidence convergence (<code>EIS &gt;= 80</code>, <code>CI &gt;= 80</code>) with clinical or
              validated genetic/SL proof and tractable modality.
            </p>
          </div>
          <div className="emboss-inset">
            <span className="badge badge-watch">WATCH (50 – 79 / 100)</span>
            <p style={{ fontSize: 12, color: "var(--text)", marginTop: 8, marginBottom: 0 }}>
              Compelling target biology (e.g., <code>KRAS G12D</code>, <code>APC/Wnt</code>) where clinical Phase 3 proof
              or therapeutic index remains open. Never upgraded to GO without evidence.
            </p>
          </div>
          <div className="emboss-inset">
            <span className="badge badge-nogo">NO-GO (&lt; 50 / 100)</span>
            <p style={{ fontSize: 12, color: "var(--text)", marginTop: 8, marginBottom: 0 }}>
              Repeated clinical failure or intractable pocket (e.g., direct pan-<code>TP53</code> reactivation) — pivot to
              indirect synthetic lethality (<code>WEE1/CHK1</code>).
            </p>
          </div>
        </div>
      </div>

      {/* Panel C: Prediction -> Live ClinicalTrials.gov Cross-Links */}
      <div className="emboss-card">
        <span className="badge badge-purple">PANEL C · PREDICTION → LIVE CLINICAL TRIAL CROSS-LINKS</span>
        <h3 style={{ margin: "8px 0 10px", fontSize: 16, color: "var(--text-hi)" }}>
          Clickable ClinicalTrials.gov Registry Verification
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>NCT ID</th>
                <th>Trial</th>
                <th>CRC Target</th>
                <th>Regimen</th>
                <th>Phase / Status</th>
                <th>BDE Call</th>
              </tr>
            </thead>
            <tbody>
              {CRC_TRIALS.map((t) => (
                <tr key={t.nct}>
                  <td>
                    <a
                      href={`https://clinicaltrials.gov/study/${t.nct}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mono"
                      style={{ fontWeight: 700 }}
                    >
                      🔗 {t.nct} ↗
                    </a>
                  </td>
                  <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{t.name}</td>
                  <td>{t.target}</td>
                  <td>{t.drug}</td>
                  <td style={{ color: "var(--muted)" }}>{t.phase}</td>
                  <td>
                    <span className={t.bdeCall === "GO" ? "badge badge-go" : "badge badge-watch"}>
                      {t.bdeCall}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Panel D: Validation Tracker */}
      <div className="emboss-card">
        <span className="badge badge-watch">PANEL D · HONEST VALIDATION TRACKER</span>
        <div className="grid-4" style={{ marginTop: 12 }}>
          {VALIDATION_STAGES.map((v) => (
            <div key={v.stage} className="emboss-inset">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                <strong style={{ fontSize: 12, color: "var(--text-hi)" }}>{v.stage}</strong>
                <span className={v.status === "COMPLETE" ? "badge badge-go" : "badge badge-watch"}>{v.status}</span>
              </div>
              <p style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 6, marginBottom: 0 }}>{v.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
