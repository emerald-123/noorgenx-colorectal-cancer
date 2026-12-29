#!/usr/bin/env python3
"""
Reproducible generator for NoorGenX_BDE_MANGO_Colorectal_Target_Decoder_v1.xlsx
3-sheet workbook: (1) Target Decoder, (2) Crosslink Matrix, (3) Executive Dashboard
Grounded in DENGE #4 (APC, KRAS, BRAF, TP53, MSI/MMR) — honest GO/WATCH/NO-GO calls preserved.
"""
import os
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

OUT_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "public",
    "documents",
    "NoorGenX_BDE_MANGO_Colorectal_Target_Decoder_v1.xlsx",
)

NAVY = PatternFill("solid", fgColor="1F3A5F")
GO_FILL = PatternFill("solid", fgColor="E8F5E9")
WATCH_FILL = PatternFill("solid", fgColor="FFF8E1")
NOGO_FILL = PatternFill("solid", fgColor="FFEBEE")
ALT_FILL = PatternFill("solid", fgColor="F8FAFC")
HDR_FONT = Font(name="Calibri", size=10, bold=True, color="FFFFFF")
BODY_FONT = Font(name="Calibri", size=10, color="1E293B")
BOLD_FONT = Font(name="Calibri", size=10, bold=True, color="1F3A5F")
THIN = Side(style="thin", color="CBD5E1")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP_L = Alignment(horizontal="left", vertical="top", wrap_text=True)
WRAP_C = Alignment(horizontal="center", vertical="top", wrap_text=True)

TARGETS = [
    (1, "PD-1 / MSI-H (dMMR)", "MLH1/MSH2/MSH6/PMS2 loss (~15% CRC)", "GO", 95, 97, 96, "Pembrolizumab / Nivo+Ipi", "KEYNOTE-177 (NCT02563002)", "5GGS"),
    (2, "BRAF V600E + EGFR", "BRAF V600E (~10% mCRC)", "GO", 91, 94, 92, "Encorafenib + Cetuximab", "BEACON CRC (NCT02928224)", "4MNF"),
    (3, "KRAS G12C + EGFR", "KRAS p.G12C (~3–4% mCRC)", "GO", 88, 91, 89, "Sotorasib + Panitumumab", "CodeBreaK 300 (NCT05198934)", "8AZV"),
    (4, "ERBB2 (HER2)", "HER2 amplification (~3–5% RAS-WT)", "GO", 86, 89, 88, "T-DXd / Tucatinib+Trastuzumab", "DESTINY-CRC02 (NCT04744831)", "3PP0"),
    (5, "WRN Helicase (MSI-H SL)", "TA-repeat instability in MSI-H/dMMR", "GO", 84, 87, 85, "HRO761 / VVD-133214", "Phase 1 Active (NCT05838768)", "7GQU"),
    (6, "KRAS G12D", "KRAS p.G12D (~12–15% CRC)", "WATCH", 71, 78, 74, "MRTX1133 / ASP3082 PROTAC", "Phase 1/2 (NCT05737706) — Calibrated WATCH", "7RPZ"),
    (7, "APC / β-Catenin (Wnt)", "APC truncating loss (~78% CRC)", "WATCH", 64, 76, 68, "PORCN/Tankyrase + MorphoRestore-NX", "Preclinical/Phase 1 — Gut-crypt TI WATCH", "4E26"),
    (8, "TP53 Direct Reactivation", "TP53 missense/loss (~60% CRC)", "NO-GO", 34, 52, 41, "Pivot to WEE1/CHK1 SL (#135)", "No Phase 3 pan-TP53 success; indirect SL preferred", "2J1X"),
]

CROSSLINKS = [
    ("KRAS G12C / G12D", "Colorectal Cancer", "Pancreatic (PDAC), NSCLC", "Shared switch-II pocket; CRC requires anti-EGFR combo due to RTK feedback."),
    ("BRAF V600E", "Colorectal Cancer", "Melanoma, Thyroid, NSCLC", "CRC requires dual BRAF + EGFR blockade (BEACON) unlike melanoma monotherapy."),
    ("MSI-H / WRN Helicase", "Colorectal Cancer", "Endometrial, Gastric Cancer", "Cross-tumor dMMR synthetic lethality flagship (DepMap Chronos)."),
    ("ERBB2 (HER2)", "Colorectal Cancer", "Breast, Gastric, NSCLC", "T-DXd (DAR 8 DXd bystander) active across HER2+ solid tumors."),
    ("APC / Wnt / CMS4 EMT", "Colorectal Cancer", "IPF, Hepatocellular, Desmoid", "Shared TGF-β/Wnt mesenchymal drift scored via MorphoRestore-NX (#150)."),
]


def build():
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    wb = openpyxl.Workbook()

    # Sheet 1: Target Decoder
    ws1 = wb.active
    ws1.title = "Target Decoder"
    ws1.freeze_panes = "C2"
    h1 = ["#", "Target / Axis", "CRC Alteration", "BDE Decision", "BDE Score", "EIS", "CI", "Lead Modality / Regimen", "Clinical / Evidence Anchor", "PDB"]
    w1 = [5, 26, 30, 14, 11, 8, 8, 30, 38, 9]
    for ci, (h, w) in enumerate(zip(h1, w1), start=1):
        c = ws1.cell(1, ci, h)
        c.fill, c.font, c.border, c.alignment = NAVY, HDR_FONT, BORDER, WRAP_C if ci in (1, 4, 5, 6, 7, 10) else WRAP_L
        ws1.column_dimensions[get_column_letter(ci)].width = w
    for ri, row in enumerate(TARGETS, start=2):
        dec = row[3]
        fill = GO_FILL if dec == "GO" else WATCH_FILL if dec == "WATCH" else NOGO_FILL
        for ci, val in enumerate(row, start=1):
            c = ws1.cell(ri, ci, val)
            c.fill, c.border = fill, BORDER
            c.font = BOLD_FONT if ci in (2, 4) else BODY_FONT
            c.alignment = WRAP_C if ci in (1, 4, 5, 6, 7, 10) else WRAP_L
        ws1.row_dimensions[ri].height = 28
    ws1.auto_filter.ref = f"A1:J{len(TARGETS) + 1}"

    # Sheet 2: Crosslink Matrix
    ws2 = wb.create_sheet("Crosslink Matrix")
    h2 = ["Target / Axis", "Primary App", "Cross-Disease Fleet Links", "Translational Note"]
    w2 = [24, 20, 30, 56]
    for ci, (h, w) in enumerate(zip(h2, w2), start=1):
        c = ws2.cell(1, ci, h)
        c.fill, c.font, c.border, c.alignment = NAVY, HDR_FONT, BORDER, WRAP_L
        ws2.column_dimensions[get_column_letter(ci)].width = w
    for ri, row in enumerate(CROSSLINKS, start=2):
        for ci, val in enumerate(row, start=1):
            c = ws2.cell(ri, ci, val)
            c.fill = ALT_FILL if ri % 2 == 0 else PatternFill("solid", fgColor="FFFFFF")
            c.font = BOLD_FONT if ci == 1 else BODY_FONT
            c.border, c.alignment = BORDER, WRAP_L
        ws2.row_dimensions[ri].height = 28

    # Sheet 3: Executive Dashboard
    ws3 = wb.create_sheet("Executive Dashboard")
    dash = [
        ("Field", "Value", "Provenance / Honesty Note"),
        ("Platform", "NoorGenX™ Colorectal Cancer Intelligence (colon.noorgenx.com)", "DENGE Registry #4 · Permanent Emboss Slate"),
        ("Primary Cohort", "TCGA-COAD / TCGA-READ (n = 594)", "LIVE GDC reference; AACR GENIE CRC (~16,400+) on Roadmap"),
        ("Targets Evaluated", len(TARGETS), "5 GO · 2 Calibrated WATCH (KRAS G12D, APC/Wnt) · 1 NO-GO (direct TP53)"),
        ("Research Use Only", "YES — In-silico decision support only", "Not an FDA-cleared diagnostic; wet-lab controls required"),
        ("Owner / UEI", "Horizon Commerce LLC · UEI NY9AHGK2BBZ7", "Contact: amjad@noorgenx.com"),
    ]
    for ri, row in enumerate(dash, start=1):
        for ci, val in enumerate(row, start=1):
            c = ws3.cell(ri, ci, val)
            c.border, c.alignment = BORDER, WRAP_L
            if ri == 1:
                c.fill, c.font = NAVY, HDR_FONT
            else:
                c.fill = ALT_FILL if ri % 2 == 0 else PatternFill("solid", fgColor="FFFFFF")
                c.font = BOLD_FONT if ci == 1 else BODY_FONT
    ws3.column_dimensions["A"].width = 24
    ws3.column_dimensions["B"].width = 48
    ws3.column_dimensions["C"].width = 56

    wb.save(OUT_PATH)
    print(f"BUILT: {OUT_PATH} ({os.path.getsize(OUT_PATH):,} bytes)")


if __name__ == "__main__":
    build()
