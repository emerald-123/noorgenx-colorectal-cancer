// NoorGenX™ Colorectal Cancer Intelligence (colon.noorgenx.com)
// Grounded in DENGE Registry #4 (APC, KRAS, BRAF, TP53, MSI/MMR) + TCGA-COAD/READ + ChEMBL v34 + ClinicalTrials.gov
// Research Use Only (RUO) — computational decision support, not clinical diagnosis.

export const CRC_META = {
  appName: "NoorGenX™ Colorectal Cancer Intelligence",
  domain: "colon.noorgenx.com",
  dengeId: 4,
  category: "Cancer — Carcinoma",
  cohortPrimary: "TCGA-COAD / TCGA-READ (n = 594)",
  cohortRoadmap: "AACR Project GENIE CRC (~16,400+ samples, Roadmap)",
  lastVerified: "2026-12-29",
  owner: "Horizon Commerce LLC · NoorGenX™",
  uei: "NY9AHGK2BBZ7",
  duns: "104653763",
  contact: "amjad@noorgenx.com",
};

export const CRC_DRIVER_FREQUENCIES = [
  { gene: "APC", pct: 78, role: "Tumor Suppressor (Wnt/β-catenin)", status: "WATCH" },
  { gene: "TP53", pct: 60, role: "Tumor Suppressor (DNA Damage)", status: "WATCH" },
  { gene: "KRAS", pct: 43, role: "Oncogene (G12D/G12V/G12C/G13D)", status: "GO" },
  { gene: "PIK3CA", pct: 20, role: "Oncogene (PI3K/AKT/mTOR)", status: "WATCH" },
  { gene: "MSI-H / dMMR", pct: 15, role: "Mismatch Repair Deficiency → WRN SL", status: "GO" },
  { gene: "BRAF V600E", pct: 10, role: "Oncogene (MAPK / Right-sided CRC)", status: "GO" },
  { gene: "ERBB2 (HER2)", pct: 4, role: "Amplification / ADC Target", status: "GO" },
];

export const CMS_SUBTYPES = [
  {
    id: "CMS1",
    name: "MSI Immune",
    share: "14%",
    drivers: "MSI-H, BRAF V600E, hypermutated, CIMP-high",
    biology: "Strong Th1 / cytotoxic T-cell infiltration; high neoantigen load.",
    strategy: "PD-1 blockade (Pembrolizumab — KEYNOTE-177) & WRN synthetic lethality.",
    color: "#34d399",
  },
  {
    id: "CMS2",
    name: "Canonical Wnt/MYC",
    share: "37%",
    drivers: "APC loss, TP53, high somatic copy-number alterations",
    biology: "Epithelial differentiation with hyperactive Wnt/β-catenin & MYC.",
    strategy: "Anti-EGFR (RAS/BRAF WT), Wnt/PORCN/Tankyrase modulation.",
    color: "#38bdf8",
  },
  {
    id: "CMS3",
    name: "Metabolic KRAS",
    share: "13%",
    drivers: "KRAS (G12D/G12V/G12C), mixed MSI, metabolic reprogramming",
    biology: "Glutamine/lipid metabolic rewiring; epithelial with moderate CIN.",
    strategy: "KRAS G12C + anti-EGFR (CodeBreaK 300); KRAS G12D degraders (WATCH).",
    color: "#f59e0b",
  },
  {
    id: "CMS4",
    name: "Mesenchymal EMT / TGF-β",
    share: "23%",
    drivers: "TGF-β activation, stromal invasion, angiogenesis, worst RFS/OS",
    biology: "Loss of CDH1 polarity, high VIM/FN1/COL1A1/ACTA2 fibrotic stroma.",
    strategy: "MorphoRestore-NX (ALK5/TGFBR1 + Wnt/Notch re-patterning) + anti-angiogenic.",
    color: "#fb7185",
  },
];

export const BDE_TARGET_MATRIX = [
  {
    target: "BRAF V600E + EGFR",
    alteration: "BRAF V600E (~10% mCRC)",
    decision: "GO",
    bdeScore: 91,
    eis: 94,
    ci: 92,
    leadModality: "Small-Molecule + mAb Combo (Encorafenib + Cetuximab)",
    evidence: "FDA-approved (BEACON CRC, NCT02928224); dual MAPK + EGFR feedback blockade.",
    pdb: "4MNF",
  },
  {
    target: "KRAS G12C + EGFR",
    alteration: "KRAS p.G12C (~3–4% mCRC)",
    decision: "GO",
    bdeScore: 88,
    eis: 91,
    ci: 89,
    leadModality: "Covalent Switch-II + mAb (Sotorasib + Panitumumab / Adagrasib + Cetuximab)",
    evidence: "CodeBreaK 300 (NCT05198934) & KRYSTAL-1 confirmed PFS benefit over SOC.",
    pdb: "8AZV",
  },
  {
    target: "PD-1 / MSI-H (dMMR)",
    alteration: "MLH1/MSH2/MSH6/PMS2 loss (~15% CRC; ~5% mCRC)",
    decision: "GO",
    bdeScore: 95,
    eis: 97,
    ci: 96,
    leadModality: "Immune Checkpoint Inhibitor (Pembrolizumab / Nivolumab + Ipilimumab)",
    evidence: "KEYNOTE-177 (NCT02563002) first-line SOC; durable responses.",
    pdb: "5GGS",
  },
  {
    target: "WRN Helicase (SL for MSI-H)",
    alteration: "Synthetic Lethal in MSI-H/dMMR (TA-dinucleotide repeat instability)",
    decision: "GO",
    bdeScore: 84,
    eis: 87,
    ci: 85,
    leadModality: "Covalent/Allosteric Small-Molecule Inhibitor (HRO761 / VVD-133214)",
    evidence: "Phase 1 clinical trials active (NCT05838768); DepMap Chronos SL flagship.",
    pdb: "7GQU",
  },
  {
    target: "ERBB2 (HER2)",
    alteration: "HER2 amplification (~3–5% RAS-WT mCRC)",
    decision: "GO",
    bdeScore: 86,
    eis: 89,
    ci: 88,
    leadModality: "ADC (Trastuzumab Deruxtecan / T-DXd) or Tucatinib + Trastuzumab",
    evidence: "DESTINY-CRC02 (NCT04744831) & MOUNTAINEER (NCT03043313) FDA-approved.",
    pdb: "3PP0",
  },
  {
    target: "KRAS G12D",
    alteration: "KRAS p.G12D (~12–15% CRC — largest KRAS allele)",
    decision: "WATCH",
    bdeScore: 71,
    eis: 78,
    ci: 74,
    leadModality: "Non-Covalent Inhibitor / PROTAC Degrader (MRTX1133 / ASP3082)",
    evidence: "Calibrated WATCH: strong preclinical/Phase 1 activity, lacks Phase 3 OS proof yet.",
    pdb: "7RPZ",
  },
  {
    target: "APC / β-Catenin (Wnt Axis)",
    alteration: "APC truncating loss (~78% CRC)",
    decision: "WATCH",
    bdeScore: 64,
    eis: 76,
    ci: 68,
    leadModality: "PORCN / Tankyrase / BCL9-β-Catenin PPI Modulator + MorphoRestore-NX",
    evidence: "Calibrated WATCH: high biological prevalence but narrow gut-crypt therapeutic index.",
    pdb: "4E26",
  },
  {
    target: "TP53 Direct Reactivation",
    alteration: "TP53 missense / loss (~60% CRC)",
    decision: "NO-GO",
    bdeScore: 34,
    eis: 52,
    ci: 41,
    leadModality: "Indirect SL via WEE1 / CHK1 preferred over direct pan-TP53 reactivation",
    evidence: "No direct pan-TP53 small-molecule has succeeded in Phase 3 CRC; pivot to WEE1 SL.",
    pdb: "2J1X",
  },
];

// Unified 2-Stage Digital Twin (Simeoni TGI + 1-Comp Bateman PK + Jusko PD)
export const TWIN_ARCHETYPES = [
  {
    id: "braf_v600e",
    label: "BRAF V600E (Right-Sided MSS)",
    prevalence: "~10% mCRC",
    lambda0: 0.14,
    lambda1: 0.45,
    x0: 1.0,
    notes: "Aggressive MAPK signaling with rapid EGFR feedback reactivation upon BRAF monotherapy.",
  },
  {
    id: "kras_g12c",
    label: "KRAS p.G12C (CMS3)",
    prevalence: "~3–4% mCRC",
    lambda0: 0.12,
    lambda1: 0.42,
    x0: 1.0,
    notes: "Requires dual KRAS G12C + anti-EGFR blockade to suppress upstream RTK rebound.",
  },
  {
    id: "msi_h",
    label: "MSI-H / dMMR (CMS1 Immune)",
    prevalence: "~15% CRC (~5% mCRC)",
    lambda0: 0.11,
    lambda1: 0.40,
    x0: 1.0,
    notes: "High tumor mutational burden & neoantigen load; strong PD-1 sensitivity & WRN SL.",
  },
  {
    id: "mss_apc_tp53",
    label: "MSS / APC-Loss + TP53 (CMS2/4)",
    prevalence: "~65% mCRC",
    lambda0: 0.10,
    lambda1: 0.38,
    x0: 1.0,
    notes: "Immune-cold canonical Wnt/mesenchymal CRC; cytotoxic backbone or anti-EGFR (RAS WT).",
  },
];

export const TWIN_REGIMENS = [
  { id: "enco_cetux", name: "Encorafenib + Cetuximab", drugClass: "BRAFi + anti-EGFR", doseMg: 300, ka: 1.4, cl: 12, v: 65, f: 0.85 },
  { id: "soto_pani", name: "Sotorasib + Panitumumab", drugClass: "KRAS G12Ci + anti-EGFR", doseMg: 960, ka: 1.2, cl: 26, v: 210, f: 0.72 },
  { id: "pembro", name: "Pembrolizumab (PD-1)", drugClass: "Checkpoint Inhibitor", doseMg: 200, ka: 2.2, cl: 0.25, v: 6.0, f: 1.0 },
  { id: "tdxd", name: "Trastuzumab Deruxtecan (T-DXd)", drugClass: "HER2-ADC (DXd)", doseMg: 380, ka: 2.0, cl: 0.42, v: 5.5, f: 1.0 },
  { id: "folfox", name: "FOLFOX (5-FU + Oxaliplatin)", drugClass: "Cytotoxic Backbone", doseMg: 400, ka: 1.6, cl: 35, v: 42, f: 0.9 },
];

// Efficacy lives strictly in K2_BY_REGIMEN_ARCHETYPE (never collapsed into drug or archetype alone)
export const K2_MATRIX = {
  braf_v600e: { enco_cetux: 0.24, soto_pani: 0.03, pembro: 0.05, tdxd: 0.04, folfox: 0.11 },
  kras_g12c: { enco_cetux: 0.03, soto_pani: 0.23, pembro: 0.04, tdxd: 0.04, folfox: 0.12 },
  msi_h: { enco_cetux: 0.08, soto_pani: 0.02, pembro: 0.31, tdxd: 0.05, folfox: 0.13 },
  mss_apc_tp53: { enco_cetux: 0.09, soto_pani: 0.02, pembro: 0.02, tdxd: 0.14, folfox: 0.16 },
};

export function simulateCrcTwin(archetypeId, regimenId, days = 42) {
  const arch = TWIN_ARCHETYPES.find((a) => a.id === archetypeId) || TWIN_ARCHETYPES[0];
  const reg = TWIN_REGIMENS.find((r) => r.id === regimenId) || TWIN_REGIMENS[0];
  const k2 = (K2_MATRIX[arch.id] && K2_MATRIX[arch.id][reg.id]) || 0.04;

  const ke = reg.cl / reg.v;
  const cMax = (reg.doseMg * reg.f) / reg.v;
  const effectiveExposure = Math.min(2.4, Math.max(0.35, Math.log10(cMax + 1) * 0.85));

  let x1 = arch.x0;
  const series = [];
  const psi = 20;
  for (let d = 0; d <= days; d += 2) {
    const growth = (arch.lambda0 * x1) / Math.pow(1 + Math.pow((arch.lambda0 / arch.lambda1) * x1, psi), 1 / psi);
    const kill = k2 * effectiveExposure * x1;
    series.push({
      day: d,
      burdenPct: Number((x1 * 100).toFixed(1)),
      conc: Number((cMax * Math.exp(-ke * 0.25) * (0.85 + 0.15 * Math.cos(d))).toFixed(2)),
    });
    x1 = Math.max(0.05, x1 + (growth - kill) * 2);
  }
  const finalBurden = series[series.length - 1].burdenPct;
  const reductionPct = Number((100 - finalBurden).toFixed(1));
  return { arch, reg, k2, cMax: Number(cMax.toFixed(2)), reductionPct, finalBurden, series };
}

export const TWIN_BACKTEST = [
  { archetype: "MSI-H / dMMR", topModel: "Pembrolizumab", trial: "KEYNOTE-177 (NCT02563002)", trialOrr: "43.8% ORR (vs 33.1% chemo)", status: "Rank Match" },
  { archetype: "BRAF V600E", topModel: "Encorafenib + Cetuximab", trial: "BEACON CRC (NCT02928224)", trialOrr: "20–26% ORR (vs 2% control)", status: "Rank Match" },
  { archetype: "KRAS p.G12C", topModel: "Sotorasib + Panitumumab", trial: "CodeBreaK 300 (NCT05198934)", trialOrr: "26.4% ORR (960mg vs 0% SOC)", status: "Rank Match" },
  { archetype: "MSS / APC-TP53", topModel: "FOLFOX", trial: "Standard First-Line mCRC", trialOrr: "~45–55% 1L ORR (HER2+ subset → T-DXd 37.8%)", status: "Partial (HER2 subgroup)" },
];

export const TWIN_CAVEATS = [
  "Model-driven simulation (Simeoni TGI + 1-compartment Bateman PK + illustrative PD) — NOT real longitudinal patient measurements (TCGA-COAD/READ lacks serial RECIST tumor-size trajectories).",
  "Kill-rate (k2) cells are illustrative RECIST-band calibration targets designed to preserve published regimen rank ordering, not individual patient survival predictions.",
  "Research Use Only (RUO): Not an FDA-cleared companion diagnostic or clinical treatment recommendation.",
];

export const COHORT_REGISTRY = [
  { name: "TCGA-COAD / TCGA-READ", status: "LIVE", count: "594 CRC patients", note: "Primary diagnosis WES + RNA-seq + clinical outcomes (GDC)." },
  { name: "AACR Project GENIE (CRC)", status: "ROADMAP", count: "~16,400+ CRC samples", note: "Adds post-progression anti-EGFR / KRAS G12C acquired resistance (not yet backend-wired)." },
  { name: "GENIE-BPC Colorectal", status: "ROADMAP", count: "~1,500+ treatment-linked pts", note: "Longitudinal PRISSMM treatment + RECIST outcomes (not yet backend-wired)." },
  { name: "cBioPortal MSK-IMPACT CRC", status: "ROADMAP", count: "~1,134 metastatic CRC", note: "Metastatic vs primary genomic divergence (not yet backend-wired)." },
];

export const CRC_PDB_PRESETS = [
  { id: "8AZV", label: "KRAS G12C (Switch-II Pocket)", target: "KRAS p.G12C", drug: "Sotorasib / Adagrasib class" },
  { id: "4MNF", label: "BRAF V600E Kinase Domain", target: "BRAF V600E", drug: "Encorafenib class" },
  { id: "7GQU", label: "WRN Helicase (MSI-H SL)", target: "WRN (Werner Syndrome)", drug: "HRO761 / VVD-133214 class" },
  { id: "3PP0", label: "ERBB2 / HER2 Kinase Domain", target: "HER2", drug: "Tucatinib / T-DXd target" },
  { id: "4E26", label: "β-Catenin / Wnt Complex", target: "APC / CTNNB1", drug: "Wnt / PPI modulation" },
  { id: "2J1X", label: "TP53 Core Domain", target: "TP53", drug: "Structural comparator" },
];

export const MORPHO_CMS4_AXES = [
  { axis: "1. Epithelial Polarity vs. EMT", drift: 84, retention: 16, genes: "CDH1 (-2.7), EPCAM (-2.2), OCLN (-1.8) vs VIM (+3.5), SNAI1 (+2.8), ZEB1 (+2.4), FN1 (+3.9)" },
  { axis: "2. Wnt / Hedgehog / Notch", drift: 88, retention: 12, genes: "AXIN2 (+3.4), LGR5 (+2.9), HES1 (+2.3), JAG1 (+2.1) — APC truncation driven" },
  { axis: "3. BMP / TGF-β Fibrosis Axis", drift: 82, retention: 18, genes: "BMP4 (-2.5), ID1 (-2.1) vs TGFB1 (+3.6), COL1A1 (+4.0), ACTA2 (+3.3), CTGF (+2.9)" },
  { axis: "4. Bioelectric & Gap-Junction", drift: 66, retention: 34, genes: "GJA1 (-2.1), KCNJ2 (-1.7), CLCN3 (-1.4)" },
  { axis: "5. Hox Positional Identity", drift: 58, retention: 42, genes: "HOXB7 (+2.1), HOXD10 (-2.0)" },
];

export const MORPHO_CANDIDATES = [
  { rank: 1, name: "Galunisertib (ALK5 / TGFBR1)", status: "Clinical-Stage", axis: "BMP / TGF-β & EMT", score: 89, cosine: 0.94, tox: "Low" },
  { rank: 2, name: "Lorecivivint (CLK2/DYRK1A Wnt)", status: "Clinical-Stage", axis: "Wnt / Hedgehog / Notch", score: 86, cosine: 0.91, tox: "Very Low" },
  { rank: 3, name: "Pirfenidone", status: "FDA-Approved", axis: "BMP / TGF-β Fibrosis", score: 82, cosine: 0.87, tox: "Very Low" },
  { rank: 4, name: "Nirogacestat (γ-Secretase / Notch)", status: "FDA-Approved", axis: "Wnt / Hedgehog / Notch", score: 78, cosine: 0.83, tox: "Low" },
  { rank: 5, name: "Amiloride (Repurposed ENaC/NHE1)", status: "Repurposed FDA", axis: "Bioelectric & Polarity", score: 72, cosine: 0.77, tox: "Very Low" },
];

export const SL_RESISTANCE_PAIRS = [
  {
    driver: "MSI-H / dMMR (MLH1/MSH2 loss)",
    partner: "WRN RecQ Helicase",
    slcs: 94,
    grade: "VALIDATED",
    modality: "Covalent/Allosteric Small Molecule (HRO761 / VVD-133214)",
    resistanceRisk: "WRN C727S binding-site mutation; replication-stress adaptation",
  },
  {
    driver: "BRAF V600E (MSS CRC)",
    partner: "EGFR Feedback Loop",
    slcs: 92,
    grade: "VALIDATED",
    modality: "Encorafenib + Cetuximab (Dual MAPK + RTK)",
    resistanceRisk: "MET amplification, KRAS/NRAS secondary mutations, MAP2K1",
  },
  {
    driver: "KRAS p.G12C (mCRC)",
    partner: "EGFR / SHP2 Rebound",
    slcs: 88,
    grade: "STRONG",
    modality: "Sotorasib + Panitumumab / Adagrasib + Cetuximab",
    resistanceRisk: "KRAS Y96D/H95Q switch-II mutations, KRAS amp, BRAF/MEK bypass",
  },
  {
    driver: "TP53-Null / Missense (60% CRC)",
    partner: "WEE1 / CHK1 (G2/M Checkpoint)",
    slcs: 81,
    grade: "STRONG",
    modality: "Adavosertib / ZN-c3 (Azenosertib) + Irinotecan",
    resistanceRisk: "Hematologic cytopenias (narrow TI); PKMYT1 compensation",
  },
  {
    driver: "ERBB2 (HER2+) & CEACAM5+ mCRC",
    partner: "Next-Gen ADC / PROTAC (#155)",
    slcs: 85,
    grade: "VALIDATED",
    modality: "T-DXd (DAR 8, DXd bystander) · KRAS G12D PROTAC (ASP3082)",
    resistanceRisk: "ILD monitoring (DXd); antigen downregulation; CRBN/VHL loss",
  },
];

export const EVIDENCE_SOURCES = [
  {
    name: "TCGA-COAD / TCGA-READ (NCI GDC)",
    version: "GDC Data Release v41",
    date: "2026-12-29",
    status: "LIVE",
    url: "portal.gdc.cancer.gov/projects/TCGA-COAD",
    href: "https://portal.gdc.cancer.gov/projects/TCGA-COAD",
    verify: "Verify somatic MAF & clinical survival directly on NCI GDC Portal.",
  },
  {
    name: "ChEMBL Bioactivity Database",
    version: "ChEMBL v34",
    date: "2026-12-29",
    status: "LIVE",
    url: "ebi.ac.uk/chembl",
    href: "https://www.ebi.ac.uk/chembl/",
    verify: "Confirm QED, MW, Ro5, and IC50/Ki for Encorafenib, Sotorasib, Tucatinib, MRTX1133.",
  },
  {
    name: "ClinicalTrials.gov (API v2)",
    version: "NCT Registry",
    date: "2026-12-29",
    status: "LIVE",
    url: "clinicaltrials.gov",
    href: "https://clinicaltrials.gov/",
    verify: "Click any NCT trial link in Panel C below to confirm phase & enrollment.",
  },
  {
    name: "Open Targets Platform",
    version: "24.09+",
    date: "2026-12-29",
    status: "LIVE",
    url: "platform.opentargets.org",
    href: "https://platform.opentargets.org/",
    verify: "Cross-check CRC target-disease genetic & tractability evidence.",
  },
  {
    name: "RCSB Protein Data Bank",
    version: "Live mmCIF/PDB",
    date: "2026-12-29",
    status: "LIVE",
    url: "rcsb.org",
    href: "https://www.rcsb.org/",
    verify: "3Dmol.js fetches 8AZV, 4MNF, 7GQU, 3PP0, 4E26, 2J1X directly from RCSB.",
  },
  {
    name: "NoorGenX DENGE Disease→Target Map (#4)",
    version: "v2.0 (78 diseases)",
    date: "2026-12-29",
    status: "INTERNAL",
    url: "disease_registry/disease_target_reference.yaml",
    href: null,
    verify: "Internal curated reference (APC, KRAS, BRAF, TP53, MSI/MMR) — no external link.",
  },
];

export const CRC_TRIALS = [
  { nct: "NCT02928224", name: "BEACON CRC", target: "BRAF V600E", drug: "Encorafenib + Cetuximab", phase: "Phase 3 (FDA Approved)", bdeCall: "GO" },
  { nct: "NCT05198934", name: "CodeBreaK 300", target: "KRAS G12C", drug: "Sotorasib + Panitumumab", phase: "Phase 3 (FDA Approved)", bdeCall: "GO" },
  { nct: "NCT02563002", name: "KEYNOTE-177", target: "MSI-H / dMMR", drug: "Pembrolizumab", phase: "Phase 3 (FDA Approved)", bdeCall: "GO" },
  { nct: "NCT04744831", name: "DESTINY-CRC02", target: "HER2+ mCRC", drug: "Trastuzumab Deruxtecan (T-DXd)", phase: "Phase 2 (FDA Approved)", bdeCall: "GO" },
  { nct: "NCT05838768", name: "HRO761 First-in-Human", target: "WRN Helicase (MSI-H)", drug: "HRO761", phase: "Phase 1 (Active)", bdeCall: "GO" },
  { nct: "NCT05737706", name: "MRTX1133 Phase 1/2", target: "KRAS G12D", drug: "MRTX1133", phase: "Phase 1/2 (Calibrated WATCH)", bdeCall: "WATCH" },
];
