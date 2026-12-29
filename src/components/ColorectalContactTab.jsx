import React from "react";
import { CRC_META } from "../data/colorectalData";

export default function ColorectalContactTab() {
  return (
    <div className="grid-2">
      <div className="emboss-card">
        <span className="badge badge-cyan">ORGANIZATION &amp; PROVENANCE (#118)</span>
        <h3 style={{ margin: "8px 0 10px", fontSize: 17, color: "var(--text-hi)" }}>
          {CRC_META.owner}
        </h3>
        <div className="mono" style={{ fontSize: 12, color: "var(--text)", lineHeight: 1.8 }}>
          <div><strong>Platform Domain:</strong> https://{CRC_META.domain}</div>
          <div><strong>Address:</strong> 8775 Kanawha Ct, Lorton, VA 22079-3022, USA</div>
          <div><strong>SAM.gov UEI:</strong> {CRC_META.uei}</div>
          <div><strong>D-U-N-S:</strong> {CRC_META.duns}</div>
          <div>
            <strong>Contact:</strong>{" "}
            <a href={`mailto:${CRC_META.contact}`}>{CRC_META.contact}</a>
          </div>
        </div>
      </div>

      <div className="emboss-card">
        <span className="badge badge-go">100% FREE &amp; OPEN ACCESS TO ALL</span>
        <h3 style={{ margin: "8px 0 10px", fontSize: 17, color: "var(--text-hi)" }}>
          Open Scientific Access &amp; Wet-Lab Collaboration
        </h3>
        <p style={{ fontSize: 12.5, color: "var(--text)", lineHeight: 1.6 }}>
          <strong>colon.noorgenx.com is completely free with open access to all</strong> — no subscriptions, no paywalls,
          and no paid plans. Academic GI oncology labs, students, clinicians, and researchers are welcome to use every module,
          download all reference files, and collaborate on wet-lab validation of <code>WRN</code> synthetic lethality and
          CMS4 <code>MorphoRestore-NX</code> organoid predictions.
        </p>
        <div className="emboss-inset" style={{ fontSize: 11.5, color: "#fbbf24" }}>
          <strong>Research Use Only (RUO):</strong> All scores, simulations, and dossiers on <code>colon.noorgenx.com</code>{" "}
          are computational research hypotheses and are not intended for clinical diagnosis or patient treatment decisions.
        </div>
      </div>
    </div>
  );
}
