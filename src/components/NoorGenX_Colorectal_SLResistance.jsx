import React from "react";
import { SL_RESISTANCE_PAIRS } from "../data/colorectalData";

export default function NoorGenX_Colorectal_SLResistance() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <span className="badge badge-purple">AGENTS #135 (SLE) · #136 (DRE) · #155 (ADC / PROTAC)</span>
        <h3 style={{ margin: "8px 0 6px", fontSize: 17, color: "var(--text-hi)" }}>
          Colorectal Cancer Synthetic Lethality, Resistance Escape &amp; Next-Gen Modalities
        </h3>
        <p style={{ margin: "0 0 14px", fontSize: 12.5, color: "var(--muted)" }}>
          Maps undruggable CRC drivers (<code>MSI-H</code>, <code>TP53</code>, <code>KRAS G12D</code>) to druggable synthetic-lethal
          partners, pre-empts clinical resistance escape routes, and pairs surface antigens with ADC/PROTAC modalities.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>CRC Driver</th>
                <th>Vulnerable Partner / Axis</th>
                <th>SLCS</th>
                <th>Grade</th>
                <th>Therapeutic Modality</th>
                <th>Known Resistance Escape (#136)</th>
              </tr>
            </thead>
            <tbody>
              {SL_RESISTANCE_PAIRS.map((p) => (
                <tr key={p.driver}>
                  <td style={{ fontWeight: 700, color: "var(--text-hi)" }}>{p.driver}</td>
                  <td style={{ color: "var(--teal)", fontWeight: 700 }}>{p.partner}</td>
                  <td className="mono">{p.slcs}/100</td>
                  <td><span className="badge badge-go">{p.grade}</span></td>
                  <td>{p.modality}</td>
                  <td style={{ color: "var(--muted)" }}>{p.resistanceRisk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
