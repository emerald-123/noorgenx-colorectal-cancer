import React, { useEffect, useState } from "react";

export default function NoorGenX_Colorectal_BioNeMo({ onOpenPdb }) {
  const [bionemo, setBionemo] = useState(null);
  const [evo2, setEvo2] = useState(null);
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    fetch("/bionemo.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setBionemo(d))
      .catch(() => {});
    fetch("/evo2_variants.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setEvo2(d))
      .catch(() => {});
  }, []);

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      // ignore
    }
  };

  const lead = bionemo?.lead;
  const boltz = lead?.boltz2;
  const molmim = bionemo?.molmim_optimization;
  const library = bionemo?.genmol?.library || [];
  const dockedRows = library.filter((m) => m.docked);
  const variants = evo2?.variants || [];

  const cliSnippet = `# Re-run locally with your isolated NVIDIA_API_KEY (never committed or exposed in browser)
export NVIDIA_API_KEY="nvapi-..."
python3 scripts/run_bionemo_crc.py all
# Outputs: public/bionemo.json (GenMol + DiffDock + Boltz-2 + MolMIM) & public/evo2_variants.json (Evo 2)`;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Header & Live NIM Status */}
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span className="badge badge-cyan">NVIDIA BIONEMO NIM · AGENT #141</span>
              {bionemo ? (
                <span className="badge badge-go">
                  LIVE NIM CAMPAIGN COMPLETE · {bionemo.generated}
                </span>
              ) : (
                <span className="badge badge-watch">LOADING PUBLIC/BIONEMO.JSON…</span>
              )}
              {bionemo?.models?.map((m) => (
                <span key={m} className="badge badge-cyan">{m}</span>
              ))}
              {evo2 && <span className="badge badge-cyan">Arc Evo 2 7B</span>}
            </div>
            <h3 style={{ margin: "4px 0", fontSize: 18, color: "var(--text-hi)" }}>
              Colorectal Cancer — Live NVIDIA BioNeMo NIM &amp; Arc Evo 2 Workbench
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", maxWidth: 880 }}>
              Real GPU-executed results from NVIDIA-hosted BioNeMo NIM microservices (
              <strong>GenMol</strong> de novo generation, <strong>DiffDock</strong> blind docking into RCSB PDB{" "}
              <code>{bionemo?.target?.pdb || "4MNF"}</code>, <strong>Boltz-2</strong> co-folding &amp; affinity,{" "}
              <strong>MolMIM</strong> CMA-ES lead optimization, and <strong>Arc Evo 2</strong> zero-shot CRC variant scoring).
              Rendered statically from <code>public/bionemo.json</code> &amp; <code>public/evo2_variants.json</code> — zero API keys in browser.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              type="button"
              className="emboss-btn active"
              onClick={() => onOpenPdb && onOpenPdb(bionemo?.target?.pdb || "4MNF")}
            >
              Inspect {bionemo?.target?.gene || "BRAF"} ({bionemo?.target?.pdb || "4MNF"}) in 3D ↗
            </button>
          </div>
        </div>

        {/* Lead Candidate Summary KPIs */}
        {lead && (
          <div style={{ marginTop: 16 }}>
            <div className="kpi-grid">
              <div className="emboss-inset">
                <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>
                  Top DiffDock Lead
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "var(--cyan)", marginTop: 4 }}>
                  {lead.id}
                </div>
                <div style={{ fontSize: 11, color: "var(--teal)", marginTop: 2 }}>
                  {lead.formula || `MW ${lead.props?.mw_est} Da`} · GenMol {lead.props?.genmol_score}
                </div>
              </div>

              <div className="emboss-inset">
                <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>
                  DiffDock Best Pose Confidence
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: lead.diffdock?.best_pose_confidence > 0 ? "var(--emerald)" : "var(--amber)",
                    marginTop: 4,
                  }}
                >
                  {lead.diffdock?.best_pose_confidence}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                  {lead.diffdock?.num_poses} poses · pose reliability only (not ΔG)
                </div>
              </div>

              <div className="emboss-inset">
                <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>
                  Boltz-2 Co-Fold Interface (ipTM)
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "var(--emerald)", marginTop: 4 }}>
                  {boltz?.status === "success" ? boltz.iptm ?? "—" : "N/A"}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                  {boltz?.status === "success"
                    ? `pTM ${boltz.ptm ?? "—"} · Binder prob ${boltz.affinity_probability_binary ?? "—"}`
                    : boltz?.details || "Not run"}
                </div>
              </div>

              <div className="emboss-inset">
                <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>
                  Boltz-2 Est. IC50 (In-Silico)
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "var(--amber)", marginTop: 4 }}>
                  {boltz?.status === "success" && boltz.affinity_ic50_uM_est != null
                    ? `${boltz.affinity_ic50_uM_est} µM`
                    : "—"}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                  {boltz?.status === "success" && boltz.affinity_pred_value_log10_ic50_uM != null
                    ? `log10(IC50 µM) = ${boltz.affinity_pred_value_log10_ic50_uM}`
                    : "Requires wet-lab IC50"}
                </div>
              </div>
            </div>

            <div
              className="emboss-inset"
              style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}
            >
              <div style={{ flex: "1 1 520px", minWidth: 0 }}>
                <div style={{ fontSize: 10.5, color: "var(--muted)", marginBottom: 4 }}>
                  LEAD SMILES ({lead.label}) ·{" "}
                  {lead.props?.rdkit_qed != null ? `RDKit QED ${lead.props.rdkit_qed} · cLogP ${lead.props.clogp} · TPSA ${lead.props.tpsa} Å²` : `MW ${lead.props?.mw_est} Da`}
                </div>
                <div className="mono" style={{ fontSize: 11.5, color: "#34d399", wordBreak: "break-all" }}>
                  {lead.smiles}
                </div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 4 }}>
                  {lead.diffdock?.interpretation}
                </div>
              </div>
              <button type="button" className="emboss-btn" onClick={() => copyText("lead", lead.smiles)}>
                {copiedKey === "lead" ? "✓ Copied SMILES" : "Copy Lead SMILES"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* GenMol + DiffDock Docked Candidates */}
      {bionemo && (
        <div className="emboss-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h4 style={{ margin: 0, fontSize: 15, color: "var(--text-hi)" }}>
                1. GenMol De Novo Generation &amp; DiffDock Blind Docking ({bionemo.target?.gene} · PDB {bionemo.target?.pdb})
              </h4>
              <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--muted)" }}>
                Seed: <strong>{bionemo.genmol?.seed}</strong> · Generated {bionemo.genmol?.generated} molecules ·
                Unique {library.length} · Passed triage {bionemo.genmol?.passed_triage} · Docked {dockedRows.length}
              </p>
            </div>
            <span className="badge badge-go">LIVE NIM OUTPUT</span>
          </div>

          <div style={{ overflowX: "auto", marginTop: 12 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Candidate / Name</th>
                  <th>Target &amp; PDB</th>
                  <th>Formula &amp; MW</th>
                  <th>RDKit QED</th>
                  <th>DiffDock Best Conf</th>
                  <th>All 5 Pose Confidences</th>
                  <th>Canonical SMILES</th>
                </tr>
              </thead>
              <tbody>
                {dockedRows.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <strong style={{ color: m.id === lead?.id ? "var(--cyan)" : "var(--text-hi)" }}>{m.id}</strong>
                      {m.name && <div style={{ fontSize: 11.5, color: "var(--text-hi)" }}>{m.name}</div>}
                      {m.id === lead?.id && (
                        <div><span className="badge badge-go" style={{ marginTop: 3 }}>TOP DIFFDOCK POSE</span></div>
                      )}
                    </td>
                    <td>
                      <div style={{ fontSize: 12, color: "var(--teal)" }}>{m.target || bionemo.target?.gene}</div>
                      {m.pdb && (
                        <button
                          type="button"
                          className="emboss-btn"
                          style={{ marginTop: 4, padding: "2px 8px", fontSize: 10.5 }}
                          onClick={() => onOpenPdb && onOpenPdb(m.pdb)}
                        >
                          3D PDB {m.pdb} ↗
                        </button>
                      )}
                    </td>
                    <td className="mono" style={{ color: "var(--teal)", fontSize: 11 }}>
                      <div>{m.formula || "—"}</div>
                      <div style={{ color: "var(--muted)" }}>{m.mw_est} Da</div>
                    </td>
                    <td>{m.rdkit_qed ?? m.genmol_score}</td>
                    <td
                      style={{
                        fontWeight: 700,
                        color: (m.diffdock?.best_pose_confidence ?? -9) > -1.5 ? "var(--emerald)" : "var(--amber)",
                      }}
                    >
                      {m.diffdock?.best_pose_confidence ?? "—"}
                      {m.elapsed_s != null && (
                        <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 400 }}>{m.elapsed_s}s GPU</div>
                      )}
                    </td>
                    <td className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                      {(m.diffdock?.pose_confidences || []).join(", ")}
                    </td>
                    <td className="mono" style={{ fontSize: 10.5, color: "#93c5fd", maxWidth: 260, wordBreak: "break-all" }}>
                      {m.smiles}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MolMIM CMA-ES Analogues */}
      {molmim?.status === "success" && molmim.analogues?.length > 0 && (
        <div className="emboss-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h4 style={{ margin: 0, fontSize: 15, color: "var(--text-hi)" }}>
                2. MolMIM CMA-ES QED-Guided Lead Optimization (Seeded from {molmim.seed_id})
              </h4>
              <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--muted)" }}>
                {molmim.method} · {molmim.analogues.length} unique analogues generated
              </p>
            </div>
            <span className="badge badge-cyan">MOLMIM CMA-ES</span>
          </div>

          <div style={{ overflowX: "auto", marginTop: 12 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Analogue ID</th>
                  <th>Formula</th>
                  <th>MW (Da)</th>
                  <th>MolMIM QED</th>
                  <th>SMILES</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {molmim.analogues.slice(0, 8).map((a) => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{a.id}</td>
                    <td className="mono" style={{ color: "var(--teal)" }}>{a.formula || "—"}</td>
                    <td>{a.mw_est}</td>
                    <td style={{ fontWeight: 700, color: "var(--emerald)" }}>{a.qed_score}</td>
                    <td className="mono" style={{ fontSize: 10.5, color: "#93c5fd", maxWidth: 340, wordBreak: "break-all" }}>
                      {a.smiles}
                    </td>
                    <td>
                      <button type="button" className="emboss-btn" onClick={() => copyText(a.id, a.smiles)}>
                        {copiedKey === a.id ? "✓" : "Copy"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ margin: "10px 0 0", fontSize: 11.5, color: "var(--muted)" }}>
            <strong>Note:</strong> {molmim.note}
          </p>
        </div>
      )}

      {/* Arc Evo 2 Variant Effect Scoring */}
      {variants.length > 0 && (
        <div className="emboss-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h4 style={{ margin: 0, fontSize: 15, color: "var(--text-hi)" }}>
                3. Arc Evo 2 Zero-Shot Colorectal Cancer Driver Variant Scoring (GRCh38 Live Ensembl)
              </h4>
              <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--muted)" }}>
                {evo2.engine} · {evo2.generated} · {evo2.interpretation}
              </p>
            </div>
            <span className="badge badge-go">LIVE EVO 2 LLR</span>
          </div>

          <div style={{ overflowX: "auto", marginTop: 12 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Gene / Mutation</th>
                  <th>dbSNP rsID</th>
                  <th>GRCh38 Locus</th>
                  <th>logP(ref)</th>
                  <th>logP(alt)</th>
                  <th>LLR (alt − ref)</th>
                  <th>CRC Biological Significance</th>
                </tr>
              </thead>
              <tbody>
                {variants.map((v) => (
                  <tr key={v.rsid}>
                    <td style={{ fontWeight: 700, color: "var(--cyan)" }}>
                      {v.gene} {v.label}
                    </td>
                    <td className="mono">{v.rsid}</td>
                    <td className="mono" style={{ color: "var(--teal)" }}>{v.variant}</td>
                    <td className="mono">{v.logp_ref}</td>
                    <td className="mono">{v.logp_alt}</td>
                    <td style={{ fontWeight: 800, color: v.llr_alt_minus_ref <= -6 ? "var(--rose)" : "var(--amber)" }}>
                      {v.llr_alt_minus_ref}
                    </td>
                    <td style={{ color: "var(--muted)", fontSize: 12 }}>{v.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ margin: "10px 0 0", fontSize: 11.5, color: "var(--muted)" }}>
            <strong>Provenance:</strong> {evo2.genomics_provenance} {evo2.model_caveat}
          </p>
        </div>
      )}

      {/* Honest Caveat + Key-Isolated CLI */}
      <div className="emboss-card">
        {bionemo?.caveat && (
          <div className="emboss-inset" style={{ marginBottom: 12, fontSize: 12, color: "var(--amber)" }}>
            <strong>Scientific Governance &amp; RUO Notice:</strong> {bionemo.caveat}
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <strong style={{ color: "var(--text-hi)", fontSize: 13.5 }}>
            Local Key-Isolated Execution Contract (Terminal Only — Never in Frontend)
          </strong>
          <button type="button" className="emboss-btn" onClick={() => copyText("cli", cliSnippet)}>
            {copiedKey === "cli" ? "✓ Copied" : "Copy Command"}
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
