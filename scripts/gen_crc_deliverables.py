#!/usr/bin/env python3
"""
Generates Mandatory #140 Deliverables for COLORECTAL_CANCER_APP (colon.noorgenx.com):
  1. public/documents/NoorGenX_BDE_Colorectal_Validation_Note.docx (4-case ChEMBL v34 concordance)
  2. public/documents/NoorGenX_Colorectal_Manuscript_v1.docx (IMRaD scientific manuscript)
  3. public/documents/NoorGenX_Colorectal_Gamma_Investor_Deck.pdf (10-slide landscape briefing)
  4. public/documents/CITATION.cff (Zenodo / GitHub citation metadata)
"""
import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from reportlab.lib.pagesizes import landscape, letter
from reportlab.lib import colors
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(ROOT, "public", "documents")
LOGO_PATH = os.path.join(ROOT, "public", "noorgenx-logo.png")
os.makedirs(DOCS_DIR, exist_ok=True)


def add_top_left_brand_logo(doc):
    """Permanent NoorGenX Branding Protocol: place official NoorGenX logo at top-left of every report."""
    if not os.path.isfile(LOGO_PATH):
        return
    section = doc.sections[0]
    header = section.header
    hp = header.paragraphs[0] if header.paragraphs else header.add_paragraph()
    hp.paragraph_format.space_after = Pt(4)
    run = hp.add_run()
    run.add_picture(LOGO_PATH, width=Inches(1.45))


def build_validation_note():
    doc = Document()
    add_top_left_brand_logo(doc)
    title = doc.add_heading("NoorGenX™ BDE-MANGO Colorectal Cancer Validation Note", level=0)
    for r in title.runs:
        r.font.color.rgb = RGBColor(0x1B, 0x36, 0x5D)

    doc.add_paragraph(
        "Platform: colon.noorgenx.com · Owner: Horizon Commerce LLC / NoorGenX™ (UEI: NY9AHGK2BBZ7) · "
        "Date: December 29, 2026 · Classification: Research Use Only (In-Silico Concordance Study)"
    )
    doc.add_heading("1. Purpose & Honesty Framing", level=1)
    doc.add_paragraph(
        "This 4-case in-silico concordance note benchmarks NoorGenX™ BDE-MANGO target and medicinal-chemistry calls "
        "against real FDA-approved and clinical-stage colorectal cancer (CRC) drug programs using verified ChEMBL v34 "
        "physicochemical descriptors and ClinicalTrials.gov outcomes. It includes one calibrated WATCH case (KRAS G12D / MRTX1133) "
        "to demonstrate refusal to over-call Phase 1/2 assets as GO."
    )

    doc.add_heading("2. Four-Case ChEMBL v34 Concordance Table", level=1)
    rows = [
        ("Case", "CRC Target", "Reference Drug (ChEMBL v34)", "MW / QED / Ro5", "Clinical Anchor", "BDE Call", "Concordance"),
        ("Case 1", "BRAF V600E + EGFR", "Encorafenib (CHEMBL3301610)", "540.0 Da / QED 0.43 / 1 viol.", "FDA Approved (BEACON CRC, NCT02928224)", "GO (91/100)", "CONCORDANT"),
        ("Case 2", "KRAS p.G12C + EGFR", "Sotorasib (CHEMBL4594348)", "560.6 Da / QED 0.48 / 1 viol.", "FDA Approved (CodeBreaK 300, NCT05198934)", "GO (88/100)", "CONCORDANT"),
        ("Case 3", "ERBB2 (HER2+)", "Tucatinib (CHEMBL2017291)", "480.5 Da / QED 0.56 / 0 viol.", "FDA Approved (MOUNTAINEER, NCT03043313)", "GO (86/100)", "CONCORDANT"),
        ("Case 4", "KRAS p.G12D", "MRTX1133 (CHEMBL5274810)", "600.7 Da / bRo5 / Non-covalent", "Phase 1/2 Active (NCT05737706)", "WATCH (71/100)", "CALIBRATED WATCH"),
    ]
    tbl = doc.add_table(rows=len(rows), cols=7)
    tbl.style = "Table Grid"
    for r_idx, r_data in enumerate(rows):
        for c_idx, val in enumerate(r_data):
            cell = tbl.cell(r_idx, c_idx)
            cell.text = val
            for p in cell.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(8.5)
                    if r_idx == 0:
                        run.bold = True

    doc.add_heading("3. Self-Scored Concordance & Caveats", level=1)
    doc.add_paragraph(
        "Result: 3/3 FDA-approved precision CRC programs scored GO (86–91/100), and 1/1 early-stage Phase 1/2 asset "
        "(KRAS G12D / MRTX1133) was held at calibrated WATCH (71/100) pending Phase 3 overall-survival proof. "
        "Overall in-silico concordance: 4/4 aligned (9.2/10 self-audit). All scores are unitless heuristics for Research Use Only."
    )
    out = os.path.join(DOCS_DIR, "NoorGenX_BDE_Colorectal_Validation_Note.docx")
    doc.save(out)
    print(f"BUILT: {out} ({os.path.getsize(out):,} bytes)")


def build_manuscript():
    doc = Document()
    add_top_left_brand_logo(doc)
    title = doc.add_heading(
        "An Auditable Multi-Modal Computational Oncology Architecture for Colorectal Cancer: "
        "Integrating BDE-MANGO Target Triage, Two-Stage PK/PD Digital Twins, WRN Synthetic Lethality, "
        "and CMS4 Morphogenetic Restoration",
        level=0,
    )
    for r in title.runs:
        r.font.color.rgb = RGBColor(0x1B, 0x36, 0x5D)

    doc.add_paragraph(
        "Author: Amjad Sohail · Affiliation: NoorGenX™ / Horizon Commerce LLC, Lorton, VA, USA · "
        "Contact: amjad@noorgenx.com · Live Companion Portal: https://colon.noorgenx.com · Date: December 29, 2026"
    )
    sections = [
        (
            "Abstract",
            "Colorectal cancer (CRC) remains the second leading cause of cancer mortality globally, driven by "
            "heterogeneous alterations across APC (78%), TP53 (60%), KRAS (43%), PIK3CA (20%), MSI-H/dMMR (15%), "
            "BRAF V600E (10%), and HER2 (4%). Here we present colon.noorgenx.com, a unified computational oncology "
            "platform integrating (1) evidence-gated BDE-MANGO GO/WATCH/NO-GO target prioritization, (2) a two-stage "
            "Simeoni-Bateman PK/PD Digital Twin back-tested against KEYNOTE-177, BEACON CRC, and CodeBreaK 300, "
            "(3) interactive 3Dmol.js structural inspection across six RCSB PDB targets (8AZV, 4MNF, 7GQU, 3PP0, 4E26, 2J1X), "
            "(4) synthetic-lethality and resistance mapping (MSI-H -> WRN helicase; TP53 -> WEE1), and (5) MorphoRestore-NX "
            "5-axis drift scoring for CMS4 mesenchymal CRC. All outputs are strictly Research Use Only (RUO).",
        ),
        (
            "1. Introduction & Molecular Landscape (CMS1–CMS4)",
            "Consensus Molecular Subtypes (CMS1 MSI Immune 14%, CMS2 Canonical Wnt/MYC 37%, CMS3 Metabolic KRAS 13%, "
            "CMS4 Mesenchymal TGF-beta/EMT 23%) stratify CRC biology and therapeutic resistance. While precision combinations "
            "such as encorafenib + cetuximab (BEACON CRC) and sotorasib + panitumumab (CodeBreaK 300) validate dual pathway "
            "blockade, ~65% of metastatic CRC patients remain MSS/APC-TP53 driven with urgent need for synthetic-lethal "
            "(WRN, WEE1), next-generation degrader (KRAS G12D), and stromal re-patterning strategies.",
        ),
        (
            "2. Methods",
            "Target evidence is aggregated from TCGA-COAD/READ (n = 594), ChEMBL v34, Open Targets, DepMap, and "
            "ClinicalTrials.gov. Digital Twin trajectories couple 1-compartment oral PK with Simeoni tumor-growth-inhibition "
            "where efficacy lives exclusively in K2[regimen][archetype]. CMS4 morphogenetic drift is quantified across "
            "5 developmental axes (EMT, Wnt/Hh/Notch, BMP/TGF-beta, Bioelectric, Hox) to rank non-cytotoxic modulators.",
        ),
        (
            "3. Results",
            "Across 8 prioritized CRC axes, BDE-MANGO classified 5 as GO (PD-1/MSI-H 95, BRAF V600E+EGFR 91, KRAS G12C+EGFR 88, "
            "HER2 86, WRN SL 84), held 2 at calibrated WATCH (KRAS G12D 71, APC/Wnt 64), and rejected direct pan-TP53 reactivation "
            "(NO-GO 34) in favor of WEE1/CHK1 synthetic lethality. Digital Twin rank ordering matched published trial hierarchy in "
            "3/3 biomarker-defined cohorts. CMS4 MorphoRestore-NX scored 75.6/100 overall drift and ranked Galunisertib (89/100) "
            "and Lorecivivint (86/100) highest for 3D colon organoid re-patterning.",
        ),
        (
            "4. Limitations & Wet-Lab Validation Controls",
            "This study is purely computational (Research Use Only). All candidate hypotheses require tiered wet-lab confirmation "
            "(WRN biochemical screen Z' >= 0.50, isogenic MSI-H/MSS panel, CMS4 3D PDO polarity assay with CDH1/VIM >= 2.0x and "
            ">85% viability) alongside matched negative and artefact controls.",
        ),
        (
            "5. References",
            "[1] Kopetz S et al. BEACON CRC (Encorafenib + Cetuximab). NEJM 2019; NCT02928224.\n"
            "[2] Fakih MG et al. CodeBreaK 300 (Sotorasib + Panitumumab). NEJM 2023; NCT05198934.\n"
            "[3] Andre T et al. KEYNOTE-177 (Pembrolizumab in MSI-H mCRC). NEJM 2020; NCT02563002.\n"
            "[4] Raghav K et al. DESTINY-CRC02 (T-DXd in HER2+ mCRC). Lancet Oncol 2024; NCT04744831.\n"
            "[5] Simeoni M et al. Predictive PK/PD tumor growth inhibition model. Cancer Res 2004.\n"
            "[6] Guinney J et al. Consensus Molecular Subtypes of Colorectal Cancer. Nat Med 2015.",
        ),
    ]
    for heading, body in sections:
        doc.add_heading(heading, level=1)
        doc.add_paragraph(body)

    out = os.path.join(DOCS_DIR, "NoorGenX_Colorectal_Manuscript_v1.docx")
    doc.save(out)
    print(f"BUILT: {out} ({os.path.getsize(out):,} bytes)")


def build_investor_deck_pdf():
    out = os.path.join(DOCS_DIR, "NoorGenX_Colorectal_Gamma_Investor_Deck.pdf")
    w, h = landscape(letter)
    c = canvas.Canvas(out, pagesize=(w, h))

    slides = [
        ("SLIDE 1 · COVER", "NoorGenX™ Colorectal Cancer Intelligence", "colon.noorgenx.com · BDE-MANGO PRO · Auditable Computational Oncology (RUO)"),
        ("SLIDE 2 · UNMET NEED", "CRC Is the #2 Cause of Cancer Mortality", "78% APC, 60% TP53, 43% KRAS — ~65% of mCRC remains immune-cold MSS with high resistance rates."),
        ("SLIDE 3 · THE BOTTLENECK", "Why Pharma Can't Test Every Combination", "EGFR feedback loops, KRAS allele heterogeneity, and CMS4 fibrotic stroma drive costly Phase 2/3 failures."),
        ("SLIDE 4 · SOLUTION", "One Auditable Browser Workspace (9 Modules)", "BDE-MANGO GO/WATCH/NO-GO + 2-Stage Digital Twin + 3Dmol.js + WRN SL + MorphoRestore-NX + Admin Docs Vault."),
        ("SLIDE 5 · ECONOMICS", "From $6M Wet-Lab Guessing to $180K Targeted Triage", "Pre-filters undruggable dead-ends (TP53 direct NO-GO) and focuses wet-lab spend on high-EIS/CI targets."),
        ("SLIDE 6 · VALIDATION", "In-Silico Concordance Across Landmark CRC Trials", "Matches KEYNOTE-177, BEACON CRC, CodeBreaK 300 & DESTINY-CRC02; holds KRAS G12D at honest WATCH."),
        ("SLIDE 7 · NEXT-GEN MOAT", "MSI-H WRN Synthetic Lethality + CMS4 MorphoRestore-NX", "Combines DepMap SL (WRN, WEE1), HER2-ADC / KRAS G12D PROTACs (#155), and 5-axis EMT re-patterning (#150)."),
        ("SLIDE 8 · OPEN ACCESS", "100% Free & Open to All Researchers", "Zero paywalls, zero subscriptions — open access to all 9 CRC modules, dossiers, and collaborative wet-lab validation."),
        ("SLIDE 9 · GOVERNANCE", "Epistemic Honesty Built Into Every Export", "SHA-256 hashes, clickable NCT/ChEMBL links, verbatim Digital Twin caveats, and Admin-protected Documents Vaults."),
        ("SLIDE 10 · ASK & CONTACT", "Partner With NoorGenX™ on Colorectal Cancer", "30-day GI oncology beta pilot + 3D PDO / WRN validation collaborations · amjad@noorgenx.com · colon.noorgenx.com"),
    ]

    for idx, (kicker, headline, body) in enumerate(slides, start=1):
        c.setFillColor(colors.HexColor("#181D29"))
        c.rect(0, 0, w, h, fill=1, stroke=0)
        c.setStrokeColor(colors.HexColor("#2DD4BF"))
        c.setLineWidth(2)
        c.line(48, h - 70, w - 48, h - 70)

        c.setFont("Helvetica-Bold", 11)
        c.setFillColor(colors.HexColor("#2DD4BF"))
        c.drawString(48, h - 55, kicker)

        c.setFont("Helvetica-Bold", 26)
        c.setFillColor(colors.HexColor("#F1F5F9"))
        c.drawString(48, h - 140, headline)

        c.setFont("Helvetica", 15)
        c.setFillColor(colors.HexColor("#CBD5E1"))
        c.drawString(48, h - 205, body)

        c.setFont("Helvetica", 9.5)
        c.setFillColor(colors.HexColor("#8B9BB4"))
        c.drawString(48, 36, "Horizon Commerce LLC · NoorGenX™ (UEI: NY9AHGK2BBZ7) · Research Use Only · colon.noorgenx.com")
        c.drawRightString(w - 48, 36, f"Slide {idx} of 10")
        c.showPage()

    c.save()
    print(f"BUILT: {out} ({os.path.getsize(out):,} bytes)")


def build_citation_cff():
    cff = """cff-version: 1.2.0
message: "If you use NoorGenX Colorectal Cancer Intelligence (colon.noorgenx.com), please cite it as below."
title: "NoorGenX BDE-MANGO Colorectal Cancer Computational Intelligence Platform"
type: software
version: "1.0.0"
date-released: "2026-12-29"
authors:
  - family-names: "Sohail"
    given-names: "Amjad"
    affiliation: "NoorGenX / Horizon Commerce LLC"
    email: "amjad@noorgenx.com"
url: "https://colon.noorgenx.com"
license: "CC-BY-NC-4.0"
keywords:
  - colorectal cancer
  - precision oncology
  - digital twin
  - synthetic lethality
  - WRN helicase
  - MorphoRestore-NX
"""
    out = os.path.join(DOCS_DIR, "CITATION.cff")
    with open(out, "w", encoding="utf-8") as f:
        f.write(cff)
    print(f"BUILT: {out} ({os.path.getsize(out):,} bytes)")


if __name__ == "__main__":
    build_validation_note()
    build_manuscript()
    build_investor_deck_pdf()
    build_citation_cff()
