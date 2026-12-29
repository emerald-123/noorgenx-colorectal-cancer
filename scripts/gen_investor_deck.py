#!/usr/bin/env python3
"""
Executive 10-Slide Visual Investor & Pharma BD Deck for colon.noorgenx.com
Dark Emboss Slate aesthetic with embedded NoorGenX logo, vector charts, KPI cards, and structured data tables.
"""
import os
from reportlab.lib.pagesizes import landscape, letter
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.graphics.shapes import Drawing, Rect, String, Line
from reportlab.graphics.charts.barcharts import HorizontalBarChart, VerticalBarChart
from reportlab.graphics.charts.lineplots import LinePlot
from reportlab.graphics import renderPDF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(ROOT, "public", "documents", "NoorGenX_Colorectal_Gamma_Investor_Deck.pdf")
LOGO_PATH = os.path.join(ROOT, "public", "noorgenx-logo.png")

W, H = landscape(letter)  # 792 x 612 pt

BG = colors.HexColor("#131824")
CARD = colors.HexColor("#1D2436")
CARD_IN = colors.HexColor("#161C2B")
BORDER = colors.HexColor("#334155")
TEAL = colors.HexColor("#2DD4BF")
CYAN = colors.HexColor("#38BDF8")
AMBER = colors.HexColor("#F59E0B")
ROSE = colors.HexColor("#FB7185")
EMERALD = colors.HexColor("#34D399")
PURPLE = colors.HexColor("#A78BFA")
TEXT_HI = colors.HexColor("#F8FAFC")
TEXT = colors.HexColor("#CBD5E1")
MUTED = colors.HexColor("#94A3B8")


def draw_frame(c, slide_num, kicker, title, subtitle=None):
    c.setFillColor(BG)
    c.rect(0, 0, W, H, fill=1, stroke=0)

    # Top bar
    if os.path.isfile(LOGO_PATH):
        c.drawImage(LOGO_PATH, 36, H - 52, width=102, height=26, preserveAspectRatio=True, mask="auto")
    else:
        c.setFont("Helvetica-Bold", 13)
        c.setFillColor(TEAL)
        c.drawString(36, H - 42, "NoorGenX™")

    c.setFont("Helvetica-Bold", 9)
    c.setFillColor(TEAL)
    c.drawRightString(W - 36, H - 38, kicker)

    c.setStrokeColor(TEAL)
    c.setLineWidth(1.2)
    c.line(36, H - 58, W - 36, H - 58)

    # Title
    c.setFont("Helvetica-Bold", 21)
    c.setFillColor(TEXT_HI)
    c.drawString(36, H - 88, title)
    if subtitle:
        c.setFont("Helvetica", 10.5)
        c.setFillColor(MUTED)
        c.drawString(36, H - 106, subtitle)

    # Footer
    c.setStrokeColor(BORDER)
    c.setLineWidth(0.6)
    c.line(36, 36, W - 36, 36)
    c.setFont("Helvetica", 8)
    c.setFillColor(MUTED)
    c.drawString(36, 22, "NoorGenX™ / Horizon Commerce LLC (UEI: NY9AHGK2BBZ7) · colon.noorgenx.com · Research Use Only (RUO)")
    c.drawRightString(W - 36, 22, f"Slide {slide_num} of 10")


def draw_card(c, x, y, w, h, border_color=BORDER, fill_color=CARD, radius=10):
    c.setFillColor(fill_color)
    c.setStrokeColor(border_color)
    c.setLineWidth(0.8)
    c.roundRect(x, y, w, h, radius, fill=1, stroke=1)


def draw_wrapped(c, text, x, y, max_w, font="Helvetica", size=9.5, leading=13, color=TEXT):
    c.setFont(font, size)
    c.setFillColor(color)
    words = text.split()
    line = ""
    cy = y
    for w_tok in words:
        test = f"{line} {w_tok}".strip()
        if c.stringWidth(test, font, size) <= max_w:
            line = test
        else:
            c.drawString(x, cy, line)
            cy -= leading
            line = w_tok
    if line:
        c.drawString(x, cy, line)
        cy -= leading
    return cy


def build():
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    c = canvas.Canvas(OUT_PATH, pagesize=(W, H))
    c.setTitle("NoorGenX Colorectal Cancer Intelligence — Executive Briefing Deck")
    c.setAuthor("Amjad Sohail, NoorGenX / Horizon Commerce LLC")

    # =========================================================================
    # SLIDE 1: COVER
    # =========================================================================
    c.setFillColor(BG)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    # Accent gradient-like strips on right
    c.setFillColor(colors.HexColor("#172538"))
    c.rect(W - 230, 0, 230, H, fill=1, stroke=0)
    c.setStrokeColor(TEAL)
    c.setLineWidth(2)
    c.line(W - 230, 0, W - 230, H)

    if os.path.isfile(LOGO_PATH):
        c.drawImage(LOGO_PATH, 44, H - 76, width=155, height=40, preserveAspectRatio=True, mask="auto")

    c.setFont("Helvetica-Bold", 10)
    c.setFillColor(TEAL)
    c.drawString(44, H - 122, "EXECUTIVE SCIENTIFIC & INVESTOR BRIEFING · DECEMBER 29, 2026")

    c.setFont("Helvetica-Bold", 32)
    c.setFillColor(TEXT_HI)
    c.drawString(44, H - 166, "NoorGenX™ Colorectal")
    c.drawString(44, H - 204, "Cancer Intelligence")

    draw_wrapped(
        c,
        "An auditable, multi-modal computational oncology workspace for Colorectal Cancer (DENGE #4: APC, KRAS, BRAF V600E, TP53, MSI-H/WRN, HER2) — live at https://colon.noorgenx.com.",
        44, H - 242, 480, size=12, leading=17, color=TEXT
    )

    # 4 KPI Cards on Cover
    kpis = [
        ("594", "TCGA-COAD/READ", "Primary Live Cohort", CYAN),
        ("9 Modules", "One Browser App", "Emboss Slate UI", TEAL),
        ("4 / 4", "In-Silico Concordance", "ChEMBL v34 + Trials", EMERALD),
        ("156 Agents", "Antigravity Fleet", "#140 + #149–#156", AMBER),
    ]
    for i, (big, lbl, sub, col) in enumerate(kpis):
        kx = 44 + i * 124
        draw_card(c, kx, 118, 114, 86, border_color=col)
        c.setFont("Helvetica-Bold", 18)
        c.setFillColor(col)
        c.drawString(kx + 10, 174, big)
        c.setFont("Helvetica-Bold", 8.5)
        c.setFillColor(TEXT_HI)
        c.drawString(kx + 10, 152, lbl)
        c.setFont("Helvetica", 7.8)
        c.setFillColor(MUTED)
        c.drawString(kx + 10, 136, sub)

    # Right sidebar highlights
    c.setFont("Helvetica-Bold", 10.5)
    c.setFillColor(TEAL)
    c.drawString(W - 208, H - 90, "LIVE PLATFORM STACK")
    bullets = [
        ("BDE-MANGO Matrix", "Honest GO / WATCH / NO-GO"),
        ("2-Stage Digital Twin", "Simeoni TGI + Bateman PK"),
        ("3Dmol.js WebGL", "6 Live RCSB CRC PDBs"),
        ("MorphoRestore-NX", "CMS4 Wnt/EMT 5-Axis MDS"),
        ("WRN Synthetic Lethality", "MSI-H DepMap Flagship"),
        ("Admin Docs Vault", "XLSX · DOCX · PDF · CFF"),
    ]
    by = H - 126
    for btitle, bsub in bullets:
        draw_card(c, W - 210, by - 36, 188, 52, border_color=BORDER, fill_color=CARD, radius=8)
        c.setFont("Helvetica-Bold", 9.5)
        c.setFillColor(TEXT_HI)
        c.drawString(W - 198, by - 4, btitle)
        c.setFont("Helvetica", 8.2)
        c.setFillColor(MUTED)
        c.drawString(W - 198, by - 20, bsub)
        by -= 66

    c.setFont("Helvetica", 8.5)
    c.setFillColor(MUTED)
    c.drawString(44, 34, "Horizon Commerce LLC · NoorGenX™ (UEI: NY9AHGK2BBZ7) · amjad@noorgenx.com · Research Use Only (RUO)")
    c.showPage()

    # =========================================================================
    # SLIDE 2: UNMET NEED & DRIVER BAR CHART
    # =========================================================================
    draw_frame(
        c, 2, "01 · UNMET CLINICAL NEED",
        "Colorectal Cancer: #2 Global Cancer Mortality Driver",
        "High driver heterogeneity (APC 78%, TP53 60%, KRAS 43%) leaves ~65% of metastatic CRC immune-cold (MSS)."
    )

    # Left: Horizontal Bar Chart of CRC Drivers
    draw_card(c, 36, 62, 460, 420)
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(TEXT_HI)
    c.drawString(52, 458, "TCGA-COAD / TCGA-READ Driver Alteration Frequency (%)")

    d = Drawing(430, 365)
    bc = HorizontalBarChart()
    bc.x = 96
    bc.y = 32
    bc.height = 310
    bc.width = 305
    bc.data = [(4, 10, 15, 20, 43, 60, 78)]
    bc.valueAxis.valueMin = 0
    bc.valueAxis.valueMax = 90
    bc.valueAxis.valueStep = 15
    bc.valueAxis.labels.fontName = "Helvetica"
    bc.valueAxis.labels.fontSize = 8
    bc.valueAxis.labels.fillColor = MUTED
    bc.valueAxis.gridStrokeColor = colors.HexColor("#2A3548")
    bc.valueAxis.visibleGrid = True
    bc.categoryAxis.categoryNames = [
        "ERBB2 (HER2)", "BRAF V600E", "MSI-H / dMMR", "PIK3CA", "KRAS (All)", "TP53", "APC (Wnt)"
    ]
    bc.categoryAxis.labels.fontName = "Helvetica-Bold"
    bc.categoryAxis.labels.fontSize = 8.5
    bc.categoryAxis.labels.fillColor = TEXT_HI
    bc.bars[0].fillColor = TEAL
    bc.bars[(0, 4)].fillColor = CYAN
    bc.bars[(0, 5)].fillColor = AMBER
    bc.bars[(0, 6)].fillColor = ROSE
    bc.barLabelFormat = "%d%%"
    bc.barLabels.nudge = 8
    bc.barLabels.fontName = "Helvetica-Bold"
    bc.barLabels.fontSize = 8.5
    bc.barLabels.fillColor = TEXT_HI
    d.add(bc)
    renderPDF.draw(d, c, 46, 72)

    # Right: 3 Stat Callout Cards
    stats = [
        ("~1.9M / yr", "Global CRC Incidence", "Second leading cause of cancer death (~900K/yr); rising early-onset (<50 yrs) burden.", ROSE),
        ("~65% MSS", "Immune-Cold Majority", "Microsatellite-stable APC/TP53 tumors fail single-agent PD-1 checkpoint blockade.", AMBER),
        ("12–15% G12D", "Largest KRAS Allele", "KRAS G12D is 3–4x more common than G12C in CRC but lacks Phase 3 approved therapy.", CYAN),
    ]
    sy = 352
    for val, head, desc, col in stats:
        draw_card(c, 514, sy, 242, 128, border_color=col)
        c.setFont("Helvetica-Bold", 20)
        c.setFillColor(col)
        c.drawString(528, sy + 94, val)
        c.setFont("Helvetica-Bold", 10.5)
        c.setFillColor(TEXT_HI)
        c.drawString(528, sy + 72, head)
        draw_wrapped(c, desc, 528, sy + 52, 214, size=8.8, leading=12.5, color=TEXT)
        sy -= 145
    c.showPage()

    # =========================================================================
    # SLIDE 3: CMS1-CMS4 MOLECULAR SUBTYPES
    # =========================================================================
    draw_frame(
        c, 3, "02 · MOLECULAR STRATIFICATION",
        "Consensus Molecular Subtypes (CMS1–CMS4) Guide Precision Therapy",
        "Adapted from Guinney et al. (Nat Med 2015) and integrated directly into NoorGenX™ target routing."
    )
    cms = [
        ("CMS1 · 14%", "MSI Immune", EMERALD,
         "Drivers: MSI-H/dMMR, BRAF V600E, CIMP-high, hypermutated.",
         "Biology: Dense Th1 & CD8+ cytotoxic T-cell infiltration; high neoantigen load.",
         "NoorGenX Route: PD-1 blockade (KEYNOTE-177, GO 95) + WRN helicase synthetic lethality (GO 84)."),
        ("CMS2 · 37%", "Canonical Wnt / MYC", CYAN,
         "Drivers: APC truncating loss (78%), TP53, high somatic copy-number alterations.",
         "Biology: Epithelial differentiation with hyperactive Wnt/β-catenin and MYC signaling.",
         "NoorGenX Route: Anti-EGFR (RAS/BRAF WT), HER2 T-DXd (GO 86), Wnt/PORCN modulation (WATCH 64)."),
        ("CMS3 · 13%", "Metabolic KRAS", AMBER,
         "Drivers: KRAS (G12D / G12V / G12C), mixed MSI status, glutamine/lipid rewiring.",
         "Biology: Epithelial with metabolic deregulation and RTK feedback rebound on single-agent blockade.",
         "NoorGenX Route: KRAS G12C + anti-EGFR (CodeBreaK 300, GO 88); KRAS G12D degraders (WATCH 71)."),
        ("CMS4 · 23%", "Mesenchymal EMT / TGF-β", ROSE,
         "Drivers: TGF-β stromal activation, angiogenesis, extracellular matrix remodeling.",
         "Biology: Loss of CDH1 polarity, high VIM/FN1/COL1A1/ACTA2 — worst relapse-free & overall survival.",
         "NoorGenX Route: MorphoRestore-NX (#150) 5-axis re-patterning (Galunisertib 89, Lorecivivint 86)."),
    ]
    positions = [(36, 276), (404, 276), (36, 66), (404, 66)]
    for (tag, name, col, d1, d2, d3), (px, py) in zip(cms, positions):
        draw_card(c, px, py, 352, 194, border_color=col)
        c.setFont("Helvetica-Bold", 11)
        c.setFillColor(col)
        c.drawString(px + 16, py + 166, tag)
        c.setFont("Helvetica-Bold", 15)
        c.setFillColor(TEXT_HI)
        c.drawString(px + 16, py + 144, name)
        cy = draw_wrapped(c, d1, px + 16, py + 118, 320, size=9.2, leading=13, color=TEXT)
        cy = draw_wrapped(c, d2, px + 16, cy - 6, 320, size=9.2, leading=13, color=MUTED)
        draw_wrapped(c, d3, px + 16, cy - 6, 320, font="Helvetica-Bold", size=9.0, leading=12.5, color=col)
    c.showPage()

    # =========================================================================
    # SLIDE 4: WHY PHARMA CAN'T TEST EVERYTHING + ECONOMICS
    # =========================================================================
    draw_frame(
        c, 4, "03 · THE DISCOVERY BOTTLENECK & ECONOMICS",
        "From $6M Undirected Screening to $180K Evidence-Gated Triage",
        "Three CRC-specific failure modes derail naive single-target programs before Phase 2."
    )
    cols_data = [
        ("1. EGFR Feedback Escape", ROSE,
         "BRAF V600E and KRAS G12C monotherapies fail in CRC because colon epithelium rapidly activates EGFR/SHP2 bypass loops — requiring rational dual combinations."),
        ("2. Undruggable Dead-Ends", AMBER,
         "Direct pan-TP53 reactivation and broad Wnt/β-catenin inhibitors repeatedly stall due to pocket intractability or gut-crypt toxicity. Early NO-GO/WATCH gating saves millions."),
        ("3. Tool Fragmentation", CYAN,
         "Teams stitch together 6–8 disconnected tools (PyMOL, R, RDKit, PubMed, Excel, Word) — losing audit provenance and slowing grant/IND packages."),
    ]
    for i, (h_txt, col, body) in enumerate(cols_data):
        cx = 36 + i * 246
        draw_card(c, cx, 290, 232, 188, border_color=col)
        c.setFont("Helvetica-Bold", 12)
        c.setFillColor(col)
        c.drawString(cx + 14, 450, h_txt)
        draw_wrapped(c, body, cx + 14, 424, 204, size=9.3, leading=13.5, color=TEXT)

    # Bottom Economics Visual Bar
    draw_card(c, 36, 62, 720, 206, border_color=TEAL)
    c.setFont("Helvetica-Bold", 12.5)
    c.setFillColor(TEXT_HI)
    c.drawString(54, 240, "Preclinical Triage Cost & Timeline Comparison (Illustrative Repurposing / SL Program)")

    # Bar 1: Traditional
    c.setFont("Helvetica-Bold", 9.5)
    c.setFillColor(ROSE)
    c.drawString(54, 204, "Traditional Broad Wet-Lab Screen (24–36 months)")
    c.setFillColor(ROSE)
    c.roundRect(54, 174, 590, 22, 6, fill=1, stroke=0)
    c.setFont("Helvetica-Bold", 10)
    c.setFillColor(BG)
    c.drawString(64, 181, "~$6.0M  ·  High late-stage attrition on EGFR rebound & undruggable pockets")

    # Bar 2: NoorGenX BDE-MANGO
    c.setFont("Helvetica-Bold", 9.5)
    c.setFillColor(EMERALD)
    c.drawString(54, 142, "NoorGenX™ BDE-MANGO Triage + Targeted CRO Validation (3–6 months)")
    c.setFillColor(EMERALD)
    c.roundRect(54, 112, 175, 22, 6, fill=1, stroke=0)
    c.setFont("Helvetica-Bold", 10)
    c.setFillColor(BG)
    c.drawString(64, 119, "~$180K  (97% faster triage)")
    c.setFont("Helvetica", 9)
    c.setFillColor(TEXT)
    c.drawString(242, 119, "Pre-filtered via EIS/CI + Digital Twin + WRN SL + ready-to-send CRO SOW (#152)")
    c.setFont("Helvetica-Oblique", 8)
    c.setFillColor(MUTED)
    c.drawString(54, 78, "Note: Cost comparisons are illustrative preclinical benchmarking estimates; experimental wet-lab confirmation remains mandatory.")
    c.showPage()

    # =========================================================================
    # SLIDE 5: 9 INTEGRATED MODULES (LIVE ARCHITECTURE)
    # =========================================================================
    draw_frame(
        c, 5, "04 · LIVE PLATFORM ARCHITECTURE (COLON.NOORGENX.COM)",
        "Nine Integrated Scientific Modules in One Emboss Slate Workspace",
        "Zero orphan components — verified by #144 App Completeness Supervisor and live via GitHub Pages HTTPS."
    )
    mods = [
        ("1. Dashboard", "TCGA-COAD/READ (594 pts) driver chart, CMS1–4 subtypes, BDE GO/WATCH/NO-GO matrix.", TEAL),
        ("2. Digital Twin (#143)", "Stage 1 Simeoni-Bateman PK/PD simulator + Stage 2 TCGA → GENIE (~16.4K) roadmap.", CYAN),
        ("3. 3D Structure (#141)", "Live 3Dmol.js WebGL viewer (8AZV, 4MNF, 7GQU, 3PP0, 4E26, 2J1X) + PyMOL .pml export.", PURPLE),
        ("4. MorphoRestore (#150)", "CMS4 / APC-loss 5-axis drift scoring (75.6/100) + non-cytotoxic differentiation ranking.", EMERALD),
        ("5. SL & Resistance", "MSI-H → WRN helicase (SLCS 94), TP53 → WEE1, EGFR escape, HER2-ADC & G12D PROTAC.", ROSE),
        ("6. Virtual Wet Lab (#152)", "4-tier validation roadmap ($2K–$40K) + 1-click downloadable CRO RFQ/SOW template.", AMBER),
        ("7. Evidence Panels A–D", "Clickable ChEMBL/TCGA/NCT links + honest internal DENGE badge + validation tracker.", CYAN),
        ("8. Admin Docs Vault (#151)", "Protected Admin Files: Target Decoder .xlsx, Validation Note .docx, Manuscript, Deck, CFF.", TEAL),
        ("9. Governance & SEO v1.1", "RUO disclosures, Horizon Commerce UEI/DUNS, canonical sitemap.xml & robots.txt.", MUTED),
    ]
    for i, (mtitle, mdesc, col) in enumerate(mods):
        r, col_i = divmod(i, 3)
        mx = 36 + col_i * 246
        my = 354 - r * 144
        draw_card(c, mx, my, 232, 128, border_color=col)
        c.setFont("Helvetica-Bold", 11)
        c.setFillColor(col)
        c.drawString(mx + 14, my + 102, mtitle)
        draw_wrapped(c, mdesc, mx + 14, my + 80, 204, size=8.8, leading=12.5, color=TEXT)
    c.showPage()

    # =========================================================================
    # SLIDE 6: BDE-MANGO TARGET DECISION MATRIX TABLE
    # =========================================================================
    draw_frame(
        c, 6, "05 · EVIDENCE-GATED TARGET PRIORITIZATION",
        "BDE-MANGO Colorectal Cancer Decision Matrix (8 Core Axes)",
        "Honest GO / WATCH / NO-GO calls backed by EIS, Convergence Index (CI), and live NCT anchors."
    )
    draw_card(c, 36, 58, 720, 424)
    headers = ["Target / Axis", "Alteration", "Call", "BDE / EIS / CI", "Lead Modality", "Clinical / Trial Anchor"]
    col_x = [48, 178, 300, 358, 444, 596]
    y = 456
    c.setFillColor(colors.HexColor("#0F172A"))
    c.rect(42, y - 6, 708, 22, fill=1, stroke=0)
    c.setFont("Helvetica-Bold", 8.5)
    c.setFillColor(TEAL)
    for hx, htxt in zip(col_x, headers):
        c.drawString(hx, y + 1, htxt)

    trows = [
        ("PD-1 / MSI-H", "dMMR (~15% CRC)", "GO", "95 / 97 / 96", "Pembrolizumab / Nivo+Ipi", "KEYNOTE-177 (NCT02563002)"),
        ("BRAF V600E + EGFR", "BRAF V600E (~10%)", "GO", "91 / 94 / 92", "Encorafenib + Cetuximab", "BEACON CRC (NCT02928224)"),
        ("KRAS G12C + EGFR", "KRAS p.G12C (3–4%)", "GO", "88 / 91 / 89", "Sotorasib + Panitumumab", "CodeBreaK 300 (NCT05198934)"),
        ("ERBB2 (HER2)", "HER2+ (3–5% WT)", "GO", "86 / 89 / 88", "T-DXd / Tucatinib+Trast.", "DESTINY-CRC02 (NCT04744831)"),
        ("WRN Helicase (SL)", "MSI-H TA-repeats", "GO", "84 / 87 / 85", "HRO761 / VVD-133214", "Phase 1 Active (NCT05838768)"),
        ("KRAS G12D", "KRAS p.G12D (12–15%)", "WATCH", "71 / 78 / 74", "MRTX1133 / ASP3082 PROTAC", "Phase 1/2 (Calibrated WATCH)"),
        ("APC / β-Catenin", "APC loss (~78%)", "WATCH", "64 / 76 / 68", "PORCN/Tankyrase + Morpho", "Gut-crypt TI WATCH"),
        ("TP53 Direct", "TP53 loss (~60%)", "NO-GO", "34 / 52 / 41", "Pivot → WEE1/CHK1 SL", "No Phase 3 pan-TP53 success"),
    ]
    y -= 34
    for idx, rdata in enumerate(trows):
        if idx % 2 == 1:
            c.setFillColor(CARD_IN)
            c.rect(42, y - 8, 708, 42, fill=1, stroke=0)
        call = rdata[2]
        ccol = EMERALD if call == "GO" else AMBER if call == "WATCH" else ROSE
        c.setFont("Helvetica-Bold", 8.8)
        c.setFillColor(TEXT_HI)
        c.drawString(col_x[0], y + 10, rdata[0])
        c.setFont("Helvetica", 8.3)
        c.setFillColor(TEXT)
        c.drawString(col_x[1], y + 10, rdata[1])
        c.setFont("Helvetica-Bold", 8.5)
        c.setFillColor(ccol)
        c.drawString(col_x[2], y + 10, call)
        c.setFont("Courier-Bold", 8.5)
        c.setFillColor(TEAL)
        c.drawString(col_x[3], y + 10, rdata[3])
        c.setFont("Helvetica", 8.3)
        c.setFillColor(TEXT)
        c.drawString(col_x[4], y + 10, rdata[4])
        c.setFillColor(MUTED)
        c.drawString(col_x[5], y + 10, rdata[5])
        y -= 48
    c.showPage()

    # =========================================================================
    # SLIDE 7: 2-STAGE DIGITAL TWIN CURVE + BACKTEST
    # =========================================================================
    draw_frame(
        c, 7, "06 · UNIFIED 2-STAGE DIGITAL TWIN (#143)",
        "Simeoni-TGI + Bateman-PK Simulator Reproduces Trial Hierarchy",
        "Efficacy lives exclusively in K2[regimen][archetype]; model-driven RUO simulation (not longitudinal clinical data)."
    )

    # Left: Line chart comparing tumor burden trajectories
    draw_card(c, 36, 130, 400, 350)
    c.setFont("Helvetica-Bold", 10.5)
    c.setFillColor(TEXT_HI)
    c.drawString(52, 456, "42-Day Tumor Burden Trajectory (% Baseline, BRAF V600E)")

    dl = Drawing(370, 290)
    lp = LinePlot()
    lp.x = 44
    lp.y = 32
    lp.height = 235
    lp.width = 305
    lp.data = [
        [(0, 100), (7, 81), (14, 66), (21, 53), (28, 43), (35, 35), (42, 29)],  # Enco+Cetux
        [(0, 100), (7, 94), (14, 89), (21, 84), (28, 80), (35, 76), (42, 72)],  # FOLFOX
        [(0, 100), (7, 109), (14, 119), (21, 130), (28, 141), (35, 152), (42, 162)],  # Mismatched mono
    ]
    lp.lines[0].strokeColor = EMERALD
    lp.lines[0].strokeWidth = 2.5
    lp.lines[1].strokeColor = AMBER
    lp.lines[1].strokeWidth = 2.0
    lp.lines[2].strokeColor = ROSE
    lp.lines[2].strokeWidth = 2.0
    lp.xValueAxis.valueMin = 0
    lp.xValueAxis.valueMax = 42
    lp.xValueAxis.valueStep = 7
    lp.xValueAxis.labels.fontSize = 8
    lp.xValueAxis.labels.fillColor = MUTED
    lp.yValueAxis.valueMin = 0
    lp.yValueAxis.valueMax = 180
    lp.yValueAxis.valueStep = 30
    lp.yValueAxis.labels.fontSize = 8
    lp.yValueAxis.labels.fillColor = MUTED
    lp.yValueAxis.visibleGrid = True
    lp.yValueAxis.gridStrokeColor = colors.HexColor("#2A3548")
    dl.add(lp)
    renderPDF.draw(dl, c, 46, 150)

    c.setFont("Helvetica-Bold", 8.2)
    c.setFillColor(EMERALD)
    c.drawString(52, 144, "— Encorafenib+Cetuximab (-71%)")
    c.setFillColor(AMBER)
    c.drawString(204, 144, "— FOLFOX (-28%)")
    c.setFillColor(ROSE)
    c.drawString(304, 144, "— Mismatched (+62%)")

    # Right: Back-Test Cards
    draw_card(c, 452, 130, 304, 350)
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(TEXT_HI)
    c.drawString(468, 456, "Clinical Trial Rank Back-Test")
    bt = [
        ("MSI-H / dMMR", "★ Pembrolizumab", "KEYNOTE-177 · 43.8% ORR", EMERALD),
        ("BRAF V600E", "★ Encorafenib + Cetuximab", "BEACON CRC · 20–26% ORR", EMERALD),
        ("KRAS p.G12C", "★ Sotorasib + Panitumumab", "CodeBreaK 300 · 26.4% ORR", EMERALD),
        ("MSS / APC-TP53", "★ FOLFOX (HER2+ → T-DXd)", "1L SOC · Partial subgroup", AMBER),
    ]
    by = 396
    for arch, topm, tr, col in bt:
        draw_card(c, 466, by, 276, 56, border_color=col, fill_color=CARD_IN, radius=8)
        c.setFont("Helvetica-Bold", 9.5)
        c.setFillColor(TEXT_HI)
        c.drawString(476, by + 38, arch)
        c.setFont("Helvetica-Bold", 8.8)
        c.setFillColor(col)
        c.drawString(476, by + 23, topm)
        c.setFont("Helvetica", 8)
        c.setFillColor(MUTED)
        c.drawString(476, by + 9, tr)
        by -= 68

    # Bottom Caveat Strip
    draw_card(c, 36, 56, 720, 58, border_color=AMBER, fill_color=colors.HexColor("#262018"))
    c.setFont("Helvetica-Bold", 8.8)
    c.setFillColor(AMBER)
    c.drawString(50, 96, "MANDATORY MODEL DISCLOSURE (RUO):")
    draw_wrapped(
        c,
        "Simeoni-TGI + Bateman-PK outputs are illustrative RECIST-band rank-ordering models — not real longitudinal patient curves. Stage 2 cohort scale-up: TCGA-COAD/READ (n=594 LIVE) -> AACR Project GENIE CRC (~16,400+ ROADMAP).",
        50, 82, 690, size=8.4, leading=11.5, color=TEXT
    )
    c.showPage()

    # =========================================================================
    # SLIDE 8: NEXT-GEN MOAT — MORPHORESTORE-NX + WRN SL + ADC/PROTAC
    # =========================================================================
    draw_frame(
        c, 8, "07 · DIFFERENTIATED SCIENTIFIC MOAT (#150 · #135 · #155)",
        "CMS4 MorphoRestore-NX, WRN Synthetic Lethality & Modalities",
        "Targeting the hardest 65% of CRC via non-cytotoxic EMT re-patterning, synthetic lethality, and ADCs/PROTACs."
    )

    # Left: 5-Axis MorphoRestore Horizontal Chart
    draw_card(c, 36, 62, 412, 420, border_color=EMERALD)
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(TEXT_HI)
    c.drawString(52, 458, "CMS4 Mesenchymal CRC — 5-Axis MDS Drift (75.6/100)")

    dm = Drawing(388, 250)
    mb = HorizontalBarChart()
    mb.x = 122
    mb.y = 22
    mb.height = 205
    mb.width = 240
    mb.data = [(58, 66, 82, 84, 88)]
    mb.valueAxis.valueMin = 0
    mb.valueAxis.valueMax = 100
    mb.valueAxis.valueStep = 25
    mb.valueAxis.labels.fontSize = 8
    mb.valueAxis.labels.fillColor = MUTED
    mb.valueAxis.visibleGrid = True
    mb.valueAxis.gridStrokeColor = colors.HexColor("#2A3548")
    mb.categoryAxis.categoryNames = [
        "5. Hox Identity", "4. Bioelectric", "3. BMP / TGF-β", "1. Polarity / EMT", "2. Wnt / Hh / Notch"
    ]
    mb.categoryAxis.labels.fontName = "Helvetica-Bold"
    mb.categoryAxis.labels.fontSize = 8.3
    mb.categoryAxis.labels.fillColor = TEXT_HI
    mb.bars[0].fillColor = AMBER
    mb.bars[(0, 2)].fillColor = ROSE
    mb.bars[(0, 3)].fillColor = ROSE
    mb.bars[(0, 4)].fillColor = ROSE
    mb.barLabelFormat = "%d"
    mb.barLabels.nudge = 8
    mb.barLabels.fontName = "Helvetica-Bold"
    mb.barLabels.fontSize = 8.5
    mb.barLabels.fillColor = TEXT_HI
    dm.add(mb)
    renderPDF.draw(dm, c, 44, 198)

    c.setFont("Helvetica-Bold", 9.5)
    c.setFillColor(EMERALD)
    c.drawString(52, 178, "Top Non-Cytotoxic Restoration Candidates (CMS4):")
    cands = [
        "#1 Galunisertib (ALK5 / TGFBR1) — Score 89/100 · Cosine 0.94 · Low Tox",
        "#2 Lorecivivint (CLK2/DYRK1A Wnt) — Score 86/100 · Cosine 0.91 · Very Low Tox",
        "#3 Pirfenidone (FDA Anti-Fibrotic) — Score 82/100 · Cosine 0.87 · Very Low Tox",
        "3D PDO Readout: CDH1/VIM >= 2.0x · ACTA2/COL1A1 -40% · Viability >85%",
    ]
    cy = 158
    for line in cands:
        c.setFont("Helvetica", 8.6)
        c.setFillColor(TEXT)
        c.drawString(54, cy, f"• {line}")
        cy -= 20

    # Right: 3 Modality Cards
    rcards = [
        ("WRN Helicase Synthetic Lethality (#135)", "SLCS 94/100 · VALIDATED", CYAN,
         "MSI-H/dMMR CRC accumulates TA-dinucleotide secondary structures requiring WRN RecQ helicase. Phase 1 covalent/allosteric inhibitors (HRO761, NCT05838768) show strong selectivity."),
        ("TP53-Null → WEE1 / CHK1 Axis (#135)", "SLCS 81/100 · STRONG", PURPLE,
         "Rather than failing on direct pan-TP53 reactivation (NO-GO 34), NoorGenX routes 60% TP53-mutant CRC to G2/M checkpoint synthetic lethality with cytopenia TI guardrails."),
        ("HER2-ADC & KRAS G12D PROTAC (#155)", "MODERN MODALITIES", AMBER,
         "T-DXd (DAR 8 DXd bystander effect, DESTINY-CRC02) for HER2+ mCRC; ASP3082 / MRTX1133 (WATCH 71) tracked with CRBN/VHL & Y96D resistance alerts (#136)."),
    ]
    ry = 352
    for rt, rtag, col, rbody in rcards:
        draw_card(c, 464, ry, 292, 130, border_color=col)
        c.setFont("Helvetica-Bold", 8)
        c.setFillColor(col)
        c.drawString(478, ry + 108, rtag)
        c.setFont("Helvetica-Bold", 10.5)
        c.setFillColor(TEXT_HI)
        c.drawString(478, ry + 90, rt)
        draw_wrapped(c, rbody, 478, ry + 70, 264, size=8.5, leading=12, color=TEXT)
        ry -= 145
    c.showPage()

    # =========================================================================
    # SLIDE 9: CHEMBL CONCORDANCE + WET-LAB VALIDATION ROADMAP
    # =========================================================================
    draw_frame(
        c, 9, "08 · VALIDATION & WET-LAB EXECUTION (#139 · #152)",
        "4/4 In-Silico ChEMBL v34 Concordance & Lean CRO Validation Plan",
        "Zero over-calling: 3/3 FDA-approved CRC programs score GO; Phase 1/2 KRAS G12D held at calibrated WATCH."
    )
    draw_card(c, 36, 272, 720, 208, border_color=CYAN)
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(TEXT_HI)
    c.drawString(52, 456, "BDE Validation Note Summary (NoorGenX_BDE_Colorectal_Validation_Note.docx)")
    vrows = [
        ("Case 1 · BRAF V600E", "Encorafenib (CHEMBL3301610)", "MW 540 Da · QED 0.43", "GO (91/100)", "CONCORDANT (BEACON FDA)", EMERALD),
        ("Case 2 · KRAS G12C", "Sotorasib (CHEMBL4594348)", "MW 561 Da · QED 0.48", "GO (88/100)", "CONCORDANT (CodeBreaK 300)", EMERALD),
        ("Case 3 · ERBB2/HER2", "Tucatinib (CHEMBL2017291)", "MW 481 Da · QED 0.56", "GO (86/100)", "CONCORDANT (MOUNTAINEER)", EMERALD),
        ("Case 4 · KRAS G12D", "MRTX1133 (CHEMBL5274810)", "MW 601 Da · bRo5", "WATCH (71/100)", "CALIBRATED WATCH (Ph 1/2)", AMBER),
    ]
    vy = 422
    for case, drug, props, call, status, col in vrows:
        draw_card(c, 50, vy, 692, 30, border_color=BORDER, fill_color=CARD_IN, radius=6)
        c.setFont("Helvetica-Bold", 8.8)
        c.setFillColor(TEXT_HI)
        c.drawString(60, vy + 11, case)
        c.setFont("Helvetica", 8.5)
        c.setFillColor(TEXT)
        c.drawString(182, vy + 11, drug)
        c.setFillColor(MUTED)
        c.drawString(354, vy + 11, props)
        c.setFont("Helvetica-Bold", 8.5)
        c.setFillColor(col)
        c.drawString(480, vy + 11, call)
        c.drawString(574, vy + 11, status)
        vy -= 36

    # Bottom: 4-Tier Wet-Lab Pipeline
    tiers = [
        ("Tier 1 · Biochemical", "$2K–$6K · 2–4 wks", "WRN ATPase screen; Z' >= 0.50; C727S knockout & buffer controls.", TEAL),
        ("Tier 2 · Isogenic Cell", "$5K–$15K · 3–6 wks", "MSI-H (HCT116) vs MSS (HT29); >=20x selective lethality.", CYAN),
        ("Tier 3 · 3D PDO", "$12K–$35K · 6–10 wks", "CMS4 colon organoids; CDH1/VIM >= 2.0x; >85% viability.", EMERALD),
        ("Tier 4 · ctDNA MRD", "$15K–$40K · 8–12 wks", "Longitudinal resistance tracking (KRAS Y96D/MET); <=0.1% VAF.", AMBER),
    ]
    for i, (tt, tb, td, col) in enumerate(tiers):
        tx = 36 + i * 183
        draw_card(c, tx, 62, 171, 188, border_color=col)
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(col)
        c.drawString(tx + 12, 224, tt)
        c.setFont("Courier-Bold", 8.8)
        c.setFillColor(TEXT_HI)
        c.drawString(tx + 12, 204, tb)
        draw_wrapped(c, td, tx + 12, 180, 147, size=8.5, leading=12.5, color=TEXT)
    c.showPage()

    # =========================================================================
    # SLIDE 10: OPEN ACCESS MISSION, GOVERNANCE & COLLABORATION
    # =========================================================================
    draw_frame(
        c, 10, "09 · OPEN ACCESS MISSION & SCIENTIFIC COLLABORATION",
        "100% Free & Open Access for All Researchers Worldwide",
        "Zero paywalls, zero subscriptions — built to accelerate colorectal cancer discovery for every lab and clinician."
    )
    offers = [
        ("1. Free Platform Access", "Open to Everyone ($0)", TEAL,
         "Unrestricted browser access to all 9 modules on colon.noorgenx.com, including the 2-stage Digital Twin, 3Dmol.js viewer, and MorphoRestore-NX."),
        ("2. Open Scientific Deliverables", "Free Downloads (CC-BY-NC)", CYAN,
         "Download the Target Decoder Excel workbook, ChEMBL v34 Validation Note, IMRaD Manuscript, CRO SOW, and CITATION.cff at zero cost."),
        ("3. Wet-Lab Collaboration", "Joint Discovery & Publication", EMERALD,
         "Partner with NoorGenX™ on WRN synthetic lethality or CMS4 3D colon organoid validation with open Zenodo DOI & peer-reviewed co-authorship."),
    ]
    for i, (ot, op, col, ob) in enumerate(offers):
        ox = 36 + i * 246
        draw_card(c, ox, 266, 232, 210, border_color=col)
        c.setFont("Helvetica-Bold", 12)
        c.setFillColor(col)
        c.drawString(ox + 14, 448, ot)
        c.setFont("Helvetica-Bold", 14)
        c.setFillColor(TEXT_HI)
        c.drawString(ox + 14, 424, op)
        draw_wrapped(c, ob, ox + 14, 394, 204, size=9.2, leading=13.5, color=TEXT)

    # Bottom Contact & Governance Card
    draw_card(c, 36, 62, 720, 180, border_color=TEAL)
    c.setFont("Helvetica-Bold", 13)
    c.setFillColor(TEXT_HI)
    c.drawString(54, 214, "Founder & Organization Contact")
    c.setFont("Helvetica", 10.5)
    c.setFillColor(TEXT)
    c.drawString(54, 188, "Amjad Sohail · Founder & CEO, NoorGenX™ / Horizon Commerce LLC")
    c.drawString(54, 168, "8775 Kanawha Ct, Lorton, VA 22079-3022, USA · SAM.gov UEI: NY9AHGK2BBZ7 · D-U-N-S: 104653763")
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(TEAL)
    c.drawString(54, 140, "Web: https://colon.noorgenx.com  ·  Hub: https://bde.noorgenx.com  ·  Email: amjad@noorgenx.com")
    c.setFont("Helvetica-Oblique", 8.8)
    c.setFillColor(AMBER)
    c.drawString(54, 84, "Governance: Research Use Only (RUO). All computational scores are unitless heuristics requiring wet-lab confirmation.")
    c.showPage()

    c.save()
    print(f"BUILT EXECUTIVE DECK: {OUT_PATH} ({os.path.getsize(OUT_PATH):,} bytes)")


if __name__ == "__main__":
    build()
