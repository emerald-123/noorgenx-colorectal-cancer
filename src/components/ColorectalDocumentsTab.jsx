import React from "react";

const OFFICIAL_ADMIN_DOCS = [
  {
    category: "Target Decoder (Excel Workbook)",
    badge: "XLSX · 3 SHEETS",
    title: "NoorGenX_BDE_MANGO_Colorectal_Target_Decoder_v1.xlsx",
    desc: "3-sheet workbook (CRC Target Decoder / Cross-Disease Crosslink Matrix / Executive Dashboard) generated via committed scripts/gen_target_decoder.py with honest GO/WATCH/NO-GO calls.",
    href: "/documents/NoorGenX_BDE_MANGO_Colorectal_Target_Decoder_v1.xlsx",
  },
  {
    category: "BDE Validation Note (In-Silico Concordance)",
    badge: "DOCX · 4 CASES",
    title: "NoorGenX_BDE_Colorectal_Validation_Note.docx",
    desc: "4-case in-silico concordance study benchmarking BDE against real approved/clinical CRC programs (BEACON, CodeBreaK 300, KEYNOTE-177 + calibrated KRAS G12D WATCH case) using ChEMBL v34 metrics.",
    href: "/documents/NoorGenX_BDE_Colorectal_Validation_Note.docx",
  },
  {
    category: "Scientific Manuscript (JCIM / Cancers Style)",
    badge: "DOCX · IMRaD",
    title: "NoorGenX_Colorectal_Manuscript_v1.docx",
    desc: "Structured scientific manuscript covering CRC molecular landscape (CMS1–CMS4), BDE-MANGO methods, Digital Twin back-test, WRN synthetic lethality, and MorphoRestore-NX.",
    href: "/documents/NoorGenX_Colorectal_Manuscript_v1.docx",
  },
  {
    category: "Gamma Investor Sales Deck (10-Slide Briefing)",
    badge: "PDF · 10 SLIDES",
    title: "NoorGenX_Colorectal_Gamma_Investor_Deck.pdf",
    desc: "Executive 10-slide investor & pharma BD briefing deck (Unmet Need -> Repurposing Economics -> Product Demo -> Moat -> Ask).",
    href: "/documents/NoorGenX_Colorectal_Gamma_Investor_Deck.pdf",
  },
  {
    category: "Open-Science Citation Metadata (#154)",
    badge: "CFF · ZENODO",
    title: "CITATION.cff",
    desc: "Standard CFF 1.2.0 citation metadata for GitHub Releases, Zenodo DOI minting, and alphaXiv discussion linking.",
    href: "/documents/CITATION.cff",
  },
];

export default function ColorectalDocumentsTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="emboss-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span className="badge badge-watch">🔒 ADMIN FILES · PROTECTED (#151)</span>
              <span className="badge badge-go">ALL 5 MANDATORY #140 DELIVERABLES</span>
            </div>
            <h3 style={{ margin: "4px 0", fontSize: 18, color: "var(--text-hi)" }}>
              Colorectal Cancer — Official Admin Documents Vault
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)" }}>
              All reference deliverables below are protected Admin Files (read-only for standard users; deletion restricted to Admin ROOT).
              In-silico computational research — Research Use Only (RUO).
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <a href="https://zenodo.org" target="_blank" rel="noreferrer" className="emboss-btn">
              Zenodo DOI ↗
            </a>
            <a href="https://www.alphaxiv.org" target="_blank" rel="noreferrer" className="emboss-btn">
              alphaXiv ↗
            </a>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 18 }}>
          {OFFICIAL_ADMIN_DOCS.map((d) => (
            <div
              key={d.title}
              className="emboss-inset"
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}
            >
              <div style={{ maxWidth: 760 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 4 }}>
                  <span className="badge badge-cyan">{d.badge}</span>
                  <span className="badge badge-watch">🔒 Admin File</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{d.category}</span>
                </div>
                <div style={{ fontWeight: 700, color: "var(--text-hi)", fontSize: 13.5 }}>{d.title}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>{d.desc}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <a href={d.href} download className="emboss-btn active">
                  Download
                </a>
                <a href={d.href} target="_blank" rel="noreferrer" className="emboss-btn">
                  Open ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
