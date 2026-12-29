import React, { useEffect, useRef, useState } from "react";
import { CRC_PDB_PRESETS } from "../data/colorectalData";

export default function NoorGenX_Colorectal_Structure3D({ initialPdb = "8AZV" }) {
  const [pdbId, setPdbId] = useState(initialPdb);
  const [style, setStyle] = useState("cartoon");
  const [status, setStatus] = useState("Loading 3D structure from RCSB PDB...");
  const viewerRef = useRef(null);

  useEffect(() => {
    if (initialPdb) setPdbId(initialPdb);
  }, [initialPdb]);

  useEffect(() => {
    let cancelled = false;
    const renderStructure = async () => {
      if (!viewerRef.current || !window.$3Dmol) {
        setStatus("3Dmol.js WebGL initializing... (requires internet to fetch RCSB PDB)");
        return;
      }
      setStatus(`Fetching RCSB PDB ${pdbId}...`);
      try {
        const res = await fetch(`https://files.rcsb.org/download/${pdbId}.pdb`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const pdbText = await res.text();
        if (cancelled) return;
        viewerRef.current.innerHTML = "";
        const viewer = window.$3Dmol.createViewer(viewerRef.current, {
          backgroundColor: "#0f131c",
        });
        viewer.addModel(pdbText, "pdb");
        if (style === "cartoon") {
          viewer.setStyle({}, { cartoon: { color: "spectrum" } });
        } else if (style === "surface") {
          viewer.setStyle({}, { cartoon: { color: "spectrum" } });
          viewer.addSurface(window.$3Dmol.SurfaceType.VDW, { opacity: 0.65, color: "#38bdf8" });
        } else {
          viewer.setStyle({}, { stick: { colorscheme: "Jmol" } });
        }
        viewer.addStyle({ hetflag: true, resn: ["HOH"], invert: false }, { hidden: true });
        viewer.addStyle({ hetflag: true }, { stick: { colorscheme: "greenCarbon", radius: 0.25 } });
        viewer.zoomTo();
        viewer.render();
        setStatus(`Loaded RCSB PDB ${pdbId} (${style}) — drag to rotate, scroll to zoom.`);
      } catch (e) {
        if (!cancelled) setStatus(`Could not load ${pdbId} from RCSB (${e.message}).`);
      }
    };
    const t = setTimeout(renderStructure, 150);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [pdbId, style]);

  const activePreset = CRC_PDB_PRESETS.find((p) => p.id === pdbId) || CRC_PDB_PRESETS[0];

  const handleDownloadPml = () => {
    const pml = `# NoorGenX Colorectal Cancer — PyMOL Script\nreinitialize\nbg_color black\nfetch ${pdbId}, async=0\nhide everything\nshow cartoon, polymer\nspectrum count, rainbow, polymer\nselect ligands, hetatm and not solvent\nshow sticks, ligands\nzoom ligands, 10\n`;
    const blob = new Blob([pml], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NoorGenX_CRC_${pdbId}.pml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <span className="badge badge-cyan">3DMOL.JS WEBGL · AGENT #141</span>
            <h3 style={{ margin: "8px 0 4px", fontSize: 17, color: "var(--text-hi)" }}>
              Interactive 3D Colorectal Cancer Target Viewer — {activePreset.label} ({pdbId})
            </h3>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
              Target: {activePreset.target} · Modality: {activePreset.drug}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["cartoon", "sticks", "surface"].map((s) => (
              <button key={s} type="button" className={`emboss-btn ${style === s ? "active" : ""}`} onClick={() => setStyle(s)}>
                {s.toUpperCase()}
              </button>
            ))}
            <button type="button" className="emboss-btn" onClick={handleDownloadPml}>
              Export PyMOL (.pml)
            </button>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
          {CRC_PDB_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`emboss-btn ${pdbId === p.id ? "active" : ""}`}
              onClick={() => setPdbId(p.id)}
            >
              {p.id} — {p.target}
            </button>
          ))}
        </div>

        <div
          ref={viewerRef}
          style={{
            width: "100%",
            height: 460,
            marginTop: 14,
            borderRadius: 16,
            border: "1px solid var(--border)",
            background: "#0f131c",
            position: "relative",
          }}
        />
        <div className="mono" style={{ fontSize: 11, color: "var(--teal)", marginTop: 8 }}>
          {status}
        </div>
      </div>

      <div className="emboss-card">
        <span className="badge badge-watch">NVIDIA BIONEMO NIM STATUS (HONEST DISCLOSURE)</span>
        <p style={{ fontSize: 12.5, color: "var(--text)", marginTop: 8, marginBottom: 0, lineHeight: 1.55 }}>
          RCSB PDB structures above load <strong>live</strong> via 3Dmol.js. Hosted NVIDIA BioNeMo NIM docking / co-folding
          (DiffDock + Boltz-2 for <code>KRAS G12D / 7RPZ</code> and <code>WRN / 7GQU</code>) is <strong>not yet run</strong> in
          this repository; once executed with your local <code>NVIDIA_API_KEY</code> via Agent <code>#141</code>, results will
          wire directly into <code>public/bionemo.json</code>.
        </p>
      </div>
    </div>
  );
}
