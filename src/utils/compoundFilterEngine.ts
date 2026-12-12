import type { BodySystemId, EvidenceGrade, PeptideCompound, RegulatoryStatus } from '../types/peptide';

export type MechanismCategoryId =
  | 'gpcr_agonist'
  | 'gpcr_inhibitory'
  | 'poly_receptor'
  | 'incretin_metabolic'
  | 'somatotropic_axis'
  | 'melanocortin_neuroendocrine'
  | 'tissue_vascular_bone'
  | 'immunomodulatory_antimicrobial'
  | 'cns_neuropeptide'
  | 'indirect_pathway';

export type AffinityTierId =
  | 'picomolar'
  | 'sub_nanomolar'
  | 'nanomolar'
  | 'micromolar'
  | 'indirect_non_canonical';

export type ReceptorSelectivityId =
  | 'selective'
  | 'poly_agonist'
  | 'multi_subtype'
  | 'indirect_pleiotropic';

export type ReceptorFamilyId =
  | 'all'
  | 'incretin_glucagon'
  | 'amylin_calcitonin'
  | 'somatotropic_gh'
  | 'melanocortin'
  | 'neuroendocrine_pituitary'
  | 'tissue_immune_bone'
  | 'non_canonical';

export type CompoundSortOption =
  | 'catalog'
  | 'affinity_desc'
  | 'evidence_desc'
  | 'mw_asc'
  | 'mw_desc';

export interface CompoundPharmacologyMeta {
  mechanisms: MechanismCategoryId[];
  primaryMoaLabel: string;
  affinityTier: AffinityTierId;
  /** Representative peer-reviewed EC50/Ki/Kd potency in nM for numeric comparison/sorting; null if uncloned/indirect */
  potencyNm: number | null;
  affinityBenchmarkLabel: string;
  affinitySourceNote: string;
  selectivity: ReceptorSelectivityId;
  receptorFamily: Exclude<ReceptorFamilyId, 'all'>;
}

export const MECHANISM_META: Record<
  MechanismCategoryId,
  { label: string; shortLabel: string; description: string }
> = {
  gpcr_agonist: {
    label: 'GPCR Direct Agonists',
    shortLabel: 'GPCR Agonist',
    description: 'Direct Gs/Gq-coupled receptor agonists with defined binding pockets.',
  },
  gpcr_inhibitory: {
    label: 'GPCR Inhibitory (Gi/o)',
    shortLabel: 'GPCR Inhibitory',
    description: 'Suppressive G-protein signaling (e.g., somatostatin analogs).',
  },
  poly_receptor: {
    label: 'Poly-Receptor Co-Agonists',
    shortLabel: 'Poly-Agonist',
    description: 'Single peptides engineered to co-activate 2–3 distinct receptors.',
  },
  incretin_metabolic: {
    label: 'Incretin & Metabolic Axis',
    shortLabel: 'Incretin / Metabolic',
    description: 'GLP-1, GIP, glucagon, amylin, and AMPK metabolic regulators.',
  },
  somatotropic_axis: {
    label: 'Somatotropic / GH Axis',
    shortLabel: 'Somatotropic / GH',
    description: 'GHRH, ghrelin secretagogues, somatostatin, and hGH fragments.',
  },
  melanocortin_neuroendocrine: {
    label: 'Melanocortin & Neuroendocrine',
    shortLabel: 'Melanocortin / Neuro',
    description: 'MC1R–MC4R, oxytocin, kisspeptin, GnRH, and vasopressin signaling.',
  },
  tissue_vascular_bone: {
    label: 'Tissue, Vascular & Bone',
    shortLabel: 'Tissue / Vascular / Bone',
    description: 'PTH1R bone anabolism, angiogenesis, actin, and ECM remodeling.',
  },
  immunomodulatory_antimicrobial: {
    label: 'Immunomodulatory & Host-Defense',
    shortLabel: 'Immune / Antimicrobial',
    description: 'Toll-like receptor, cathelicidin, and NF-κB immune pathways.',
  },
  cns_neuropeptide: {
    label: 'CNS & Neuropeptides',
    shortLabel: 'CNS Neuropeptide',
    description: 'Central neurotrophic, sleep, and anxiolytic neuropeptide modulators.',
  },
  indirect_pathway: {
    label: 'Indirect / Non-Canonical',
    shortLabel: 'Indirect / Non-Canonical',
    description: 'Intracellular, enzymatic, or uncloned receptor pathway modulation.',
  },
};

export const AFFINITY_TIER_META: Record<
  AffinityTierId,
  { label: string; rangeLabel: string; rank: number; description: string }
> = {
  picomolar: {
    label: 'Picomolar',
    rangeLabel: '< 0.1 nM',
    rank: 1,
    description: 'Ultra-high potency GPCR engagement (EC50/Ki below 100 pM).',
  },
  sub_nanomolar: {
    label: 'Sub-Nanomolar',
    rangeLabel: '0.1 – 1.0 nM',
    rank: 2,
    description: 'High-affinity receptor binding in the sub-nanomolar range.',
  },
  nanomolar: {
    label: 'Nanomolar',
    rangeLabel: '1 – 100 nM',
    rank: 3,
    description: 'Classical nanomolar ligand-receptor affinity.',
  },
  micromolar: {
    label: 'Micromolar',
    rangeLabel: '> 100 nM (µM)',
    rank: 4,
    description: 'Low-affinity receptor, transporter, or intracellular binding (µM).',
  },
  indirect_non_canonical: {
    label: 'Indirect / Uncloned',
    rangeLabel: 'No cloned Kd',
    rank: 5,
    description: 'Operates via downstream pathways without an established cloned receptor Kd.',
  },
};

export const SELECTIVITY_META: Record<
  ReceptorSelectivityId,
  { label: string; description: string }
> = {
  selective: {
    label: 'Single-Receptor Selective',
    description: 'Primarily engages a single canonical receptor target.',
  },
  poly_agonist: {
    label: 'Dual / Triple Poly-Agonist',
    description: 'Unimolecular co-agonist spanning two or three hormone receptors.',
  },
  multi_subtype: {
    label: 'Multi-Subtype / Cross-Receptor',
    description: 'Engages multiple receptor subtypes within a family (e.g., MC1/3/4R, SSTR2/5).',
  },
  indirect_pleiotropic: {
    label: 'Pleiotropic / Non-Canonical',
    description: 'Modulates intracellular enzymes, transporters, or multi-step cascades.',
  },
};

export const RECEPTOR_FAMILY_META: Record<ReceptorFamilyId, { label: string }> = {
  all: { label: 'All Receptor Families' },
  incretin_glucagon: { label: 'Incretin & Glucagon (GLP-1R / GIPR / GCGR)' },
  amylin_calcitonin: { label: 'Amylin & Calcitonin (AMY1R / AMY3R / CTR)' },
  somatotropic_gh: { label: 'Somatotropic Axis (GHRHR / GHSR-1a / SSTR)' },
  melanocortin: { label: 'Melanocortin System (MC1R / MC3R / MC4R)' },
  neuroendocrine_pituitary: { label: 'Hypothalamic / Pituitary (OXTR / KISS1R / GnRHR / AVPR2)' },
  tissue_immune_bone: { label: 'Tissue, Bone & Immune (PTH1R / TLR / FPR2 / VEGFR2)' },
  non_canonical: { label: 'Non-Canonical / Intracellular Targets' },
};

const COMPOUND_PHARMACOLOGY_MAP: Record<string, CompoundPharmacologyMeta> = {
  semaglutide: {
    mechanisms: ['gpcr_agonist', 'incretin_metabolic'],
    primaryMoaLabel: 'Selective GLP-1R GPCR Agonist (C18 albumin-bound)',
    affinityTier: 'picomolar',
    potencyNm: 0.0062,
    affinityBenchmarkLabel: 'GLP-1R EC50 ~6.2 pM (0.38 nM w/ albumin)',
    affinitySourceNote: 'Lau et al., J Med Chem 2015',
    selectivity: 'selective',
    receptorFamily: 'incretin_glucagon',
  },
  tirzepatide: {
    mechanisms: ['gpcr_agonist', 'incretin_metabolic', 'poly_receptor'],
    primaryMoaLabel: 'Imbalanced Dual GIPR / GLP-1R Co-Agonist',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.135,
    affinityBenchmarkLabel: 'GIPR Ki ~0.135 nM · GLP-1R Ki ~4.23 nM',
    affinitySourceNote: 'Coskun et al., Mol Metab 2018',
    selectivity: 'poly_agonist',
    receptorFamily: 'incretin_glucagon',
  },
  liraglutide: {
    mechanisms: ['gpcr_agonist', 'incretin_metabolic'],
    primaryMoaLabel: 'Selective GLP-1R GPCR Agonist (C16 acylated)',
    affinityTier: 'picomolar',
    potencyNm: 0.061,
    affinityBenchmarkLabel: 'GLP-1R EC50 ~61 pM (free receptor assay)',
    affinitySourceNote: 'Knudsen & Lau, Front Endocrinol 2019',
    selectivity: 'selective',
    receptorFamily: 'incretin_glucagon',
  },
  dulaglutide: {
    mechanisms: ['gpcr_agonist', 'incretin_metabolic'],
    primaryMoaLabel: 'GLP-1R GPCR Agonist (IgG4-Fc dimeric fusion)',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.12,
    affinityBenchmarkLabel: 'GLP-1R EC50 ~0.07–0.20 nM',
    affinitySourceNote: 'Glaesner et al., Diabetes Metab Res Rev 2010',
    selectivity: 'selective',
    receptorFamily: 'incretin_glucagon',
  },
  retatrutide: {
    mechanisms: ['gpcr_agonist', 'incretin_metabolic', 'poly_receptor'],
    primaryMoaLabel: 'Triple GIPR / GLP-1R / GCGR Co-Agonist',
    affinityTier: 'picomolar',
    potencyNm: 0.064,
    affinityBenchmarkLabel: 'GIPR EC50 0.064 nM · GLP-1R 0.77 nM · GCGR 5.79 nM',
    affinitySourceNote: 'Coskun et al., Cell Metab 2022',
    selectivity: 'poly_agonist',
    receptorFamily: 'incretin_glucagon',
  },
  cagrilintide: {
    mechanisms: ['gpcr_agonist', 'incretin_metabolic', 'poly_receptor'],
    primaryMoaLabel: 'Dual Amylin (AMY1R/3R) & Calcitonin (CTR) Agonist',
    affinityTier: 'picomolar',
    potencyNm: 0.049,
    affinityBenchmarkLabel: 'AMY1R / AMY3R / CTR EC50 ~17–49 pM',
    affinitySourceNote: 'Kruse et al., J Med Chem 2021',
    selectivity: 'poly_agonist',
    receptorFamily: 'amylin_calcitonin',
  },
  tesamorelin: {
    mechanisms: ['gpcr_agonist', 'somatotropic_axis'],
    primaryMoaLabel: 'Stabilized GHRHR Pituitary GPCR Agonist',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.25,
    affinityBenchmarkLabel: 'GHRHR binding IC50 ~0.1–0.5 nM',
    affinitySourceNote: 'Ferdinandi et al., J Clin Endocrinol Metab',
    selectivity: 'selective',
    receptorFamily: 'somatotropic_gh',
  },
  sermorelin: {
    mechanisms: ['gpcr_agonist', 'somatotropic_axis'],
    primaryMoaLabel: 'Native GHRH(1-29) Pituitary GPCR Agonist',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.4,
    affinityBenchmarkLabel: 'GHRHR Kd / EC50 ~0.2–0.8 nM',
    affinitySourceNote: 'Prakash & Goa, BioDrugs 1999',
    selectivity: 'selective',
    receptorFamily: 'somatotropic_gh',
  },
  cjc1295: {
    mechanisms: ['gpcr_agonist', 'somatotropic_axis'],
    primaryMoaLabel: 'DPP-4-Resistant GHRHR(1-29) Analog Agonist',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.5,
    affinityBenchmarkLabel: 'GHRHR EC50 ~0.2–1.0 nM',
    affinitySourceNote: 'Jette et al., Endocrinology 2005',
    selectivity: 'selective',
    receptorFamily: 'somatotropic_gh',
  },
  ipamorelin: {
    mechanisms: ['gpcr_agonist', 'somatotropic_axis'],
    primaryMoaLabel: 'Selective Ghrelin Receptor (GHSR-1a) Pentapeptide Agonist',
    affinityTier: 'nanomolar',
    potencyNm: 1.3,
    affinityBenchmarkLabel: 'GHSR-1a EC50 ~1.3 nM (Ki ~2.5 nM)',
    affinitySourceNote: 'Raun et al., Eur J Endocrinol 1998',
    selectivity: 'selective',
    receptorFamily: 'somatotropic_gh',
  },
  octreotide: {
    mechanisms: ['gpcr_inhibitory', 'somatotropic_axis'],
    primaryMoaLabel: 'Somatostatin Receptor (SSTR2 / SSTR5) Inhibitory Agonist',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.4,
    affinityBenchmarkLabel: 'SSTR2 Ki ~0.3–0.6 nM · SSTR5 Ki ~6.3 nM',
    affinitySourceNote: 'Lamberts et al., N Engl J Med 1996',
    selectivity: 'multi_subtype',
    receptorFamily: 'somatotropic_gh',
  },
  bremelanotide: {
    mechanisms: ['gpcr_agonist', 'melanocortin_neuroendocrine'],
    primaryMoaLabel: 'Cyclic Melanocortin GPCR Agonist (MC4R / MC3R / MC1R)',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.5,
    affinityBenchmarkLabel: 'MC4R Ki ~0.2–1.0 nM (nanomolar MC1R/MC3R)',
    affinitySourceNote: 'FDA Prescribing Information (Vyleesi)',
    selectivity: 'multi_subtype',
    receptorFamily: 'melanocortin',
  },
  oxytocin: {
    mechanisms: ['gpcr_agonist', 'melanocortin_neuroendocrine'],
    primaryMoaLabel: 'Oxytocin Receptor (OXTR) GPCR Agonist',
    affinityTier: 'nanomolar',
    potencyNm: 1.2,
    affinityBenchmarkLabel: 'OXTR Ki ~0.8–2.0 nM (weak partial AVPR1A)',
    affinitySourceNote: 'Gimpl & Fahrenholz, Physiol Rev 2001',
    selectivity: 'multi_subtype',
    receptorFamily: 'neuroendocrine_pituitary',
  },
  kisspeptin: {
    mechanisms: ['gpcr_agonist', 'melanocortin_neuroendocrine'],
    primaryMoaLabel: 'Hypothalamic KISS1R (GPR54) GPCR Agonist',
    affinityTier: 'nanomolar',
    potencyNm: 2.5,
    affinityBenchmarkLabel: 'KISS1R Ki ~1.8–4.2 nM',
    affinitySourceNote: 'Kotani et al., J Biol Chem 2001',
    selectivity: 'selective',
    receptorFamily: 'neuroendocrine_pituitary',
  },
  gonadorelin: {
    mechanisms: ['gpcr_agonist', 'melanocortin_neuroendocrine'],
    primaryMoaLabel: 'Pituitary GnRH Receptor (GnRHR) GPCR Agonist',
    affinityTier: 'sub_nanomolar',
    potencyNm: 0.6,
    affinityBenchmarkLabel: 'GnRHR Kd / EC50 ~0.3–1.2 nM',
    affinitySourceNote: 'Millar et al., Endocr Rev 2004',
    selectivity: 'selective',
    receptorFamily: 'neuroendocrine_pituitary',
  },
  desmopressin: {
    mechanisms: ['gpcr_agonist', 'melanocortin_neuroendocrine'],
    primaryMoaLabel: 'Selective Vasopressin V2 Receptor (AVPR2) Agonist',
    affinityTier: 'nanomolar',
    potencyNm: 2.0,
    affinityBenchmarkLabel: 'AVPR2 Ki ~1–4 nM (>2,000x V2/V1a selectivity)',
    affinitySourceNote: 'Manning et al., J Neuroendocrinol 2012',
    selectivity: 'selective',
    receptorFamily: 'neuroendocrine_pituitary',
  },
  teriparatide: {
    mechanisms: ['gpcr_agonist', 'tissue_vascular_bone'],
    primaryMoaLabel: 'Parathyroid Hormone Receptor 1 (PTH1R) Bone-Anabolic Agonist',
    affinityTier: 'nanomolar',
    potencyNm: 2.2,
    affinityBenchmarkLabel: 'PTH1R Kd / EC50 ~1–5 nM',
    affinitySourceNote: 'Neer et al., N Engl J Med 2001',
    selectivity: 'selective',
    receptorFamily: 'tissue_immune_bone',
  },
  thymosin_alpha_1: {
    mechanisms: ['immunomodulatory_antimicrobial'],
    primaryMoaLabel: 'Dendritic / T-Cell TLR2 & TLR9 Immunomodulator',
    affinityTier: 'nanomolar',
    potencyNm: 35,
    affinityBenchmarkLabel: 'TLR2 / TLR9 functional EC50 ~10–100 nM (cellular)',
    affinitySourceNote: 'Romani et al., Ann N Y Acad Sci 2007',
    selectivity: 'multi_subtype',
    receptorFamily: 'tissue_immune_bone',
  },
  ll37: {
    mechanisms: ['immunomodulatory_antimicrobial', 'tissue_vascular_bone'],
    primaryMoaLabel: 'Host-Defense Peptide (FPR2 / P2X7 / Membrane Pore)',
    affinityTier: 'micromolar',
    potencyNm: 1200,
    affinityBenchmarkLabel: 'FPR2 / P2X7 functional EC50 ~0.5–2.0 µM (1,200 nM)',
    affinitySourceNote: 'De Yang et al., J Exp Med 2000',
    selectivity: 'multi_subtype',
    receptorFamily: 'tissue_immune_bone',
  },
  kpv: {
    mechanisms: ['immunomodulatory_antimicrobial', 'melanocortin_neuroendocrine'],
    primaryMoaLabel: 'PepT1-Transported Intracellular NF-κB Inhibitor',
    affinityTier: 'micromolar',
    potencyNm: 5000,
    affinityBenchmarkLabel: 'PepT1 uptake Km / NF-κB inhibition ~1–10 µM',
    affinitySourceNote: 'Dalmasso et al., Gastroenterology 2008',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'melanocortin',
  },
  tb500: {
    mechanisms: ['tissue_vascular_bone', 'indirect_pathway'],
    primaryMoaLabel: 'G-Actin Sequestering Fragment / ILK-Akt Axis',
    affinityTier: 'micromolar',
    potencyNm: 1000,
    affinityBenchmarkLabel: 'G-actin Kd ~0.5–2 µM (parent Tβ4); fragment indirect',
    affinitySourceNote: 'Goldstein et al., Ann N Y Acad Sci 2012',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'tissue_immune_bone',
  },
  selank: {
    mechanisms: ['cns_neuropeptide', 'indirect_pathway'],
    primaryMoaLabel: 'Enkephalinase Inhibitor & Proposed GABAergic Modulator',
    affinityTier: 'micromolar',
    potencyNm: 2500,
    affinityBenchmarkLabel: 'CNS peptidase / allosteric assays in µM range',
    affinitySourceNote: 'Zozulia et al., Bull Exp Biol Med 2001',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'non_canonical',
  },
  bpc157: {
    mechanisms: ['tissue_vascular_bone', 'indirect_pathway'],
    primaryMoaLabel: 'Indirect VEGFR2 / eNOS / FAK-Paxillin Vascular Modulator',
    affinityTier: 'indirect_non_canonical',
    potencyNm: null,
    affinityBenchmarkLabel: 'Indirect signaling (no cloned high-affinity receptor Kd)',
    affinitySourceNote: 'Sikiric et al., Curr Pharm Des 2018',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'tissue_immune_bone',
  },
  aod9604: {
    mechanisms: ['somatotropic_axis', 'indirect_pathway'],
    primaryMoaLabel: 'Non-GHR hGH(177-191) Lipolytic Fragment (Proposed β3-AR)',
    affinityTier: 'indirect_non_canonical',
    potencyNm: null,
    affinityBenchmarkLabel: 'Does not bind GHR; indirect preclinical pathway',
    affinitySourceNote: 'Stier et al., J Endocrinol Metab 2013',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'somatotropic_gh',
  },
  ghk_cu: {
    mechanisms: ['tissue_vascular_bone', 'indirect_pathway'],
    primaryMoaLabel: 'Copper-Chelating Tripeptide / TGF-β & ECM Remodeling',
    affinityTier: 'indirect_non_canonical',
    potencyNm: null,
    affinityBenchmarkLabel: 'Cu2+ coordination complex; non-receptor gene modulation',
    affinitySourceNote: 'Pickart & Margolina, Int J Mol Sci 2018',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'tissue_immune_bone',
  },
  mots_c: {
    mechanisms: ['incretin_metabolic', 'indirect_pathway'],
    primaryMoaLabel: 'Mitochondrial Folate-AICAR-AMPK Stress Regulator',
    affinityTier: 'indirect_non_canonical',
    potencyNm: null,
    affinityBenchmarkLabel: 'Intracellular / nuclear AMPK activation (no cloned GPCR)',
    affinitySourceNote: 'Lee et al., Cell Metab 2015',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'non_canonical',
  },
  semax: {
    mechanisms: ['cns_neuropeptide', 'melanocortin_neuroendocrine', 'indirect_pathway'],
    primaryMoaLabel: 'ACTH(4-10) Neurotrophic (BDNF/TrkB) & Indirect MC4 Modulator',
    affinityTier: 'indirect_non_canonical',
    potencyNm: null,
    affinityBenchmarkLabel: 'Indirect BDNF/TrkB & peptidase pathway modulation',
    affinitySourceNote: 'Dolotov et al., Brain Res 2006',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'melanocortin',
  },
  epitalon: {
    mechanisms: ['cns_neuropeptide', 'indirect_pathway'],
    primaryMoaLabel: 'Proposed Chromatin / Telomerase Promoter Tetrapeptide',
    affinityTier: 'indirect_non_canonical',
    potencyNm: null,
    affinityBenchmarkLabel: 'No cloned membrane receptor or validated human Kd',
    affinitySourceNote: 'Khavinson et al., Neuro Endocrinol Lett',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'non_canonical',
  },
  dsip: {
    mechanisms: ['cns_neuropeptide', 'indirect_pathway'],
    primaryMoaLabel: 'Endogenous Neuropeptide (Unidentified CNS Binding Sites)',
    affinityTier: 'indirect_non_canonical',
    potencyNm: null,
    affinityBenchmarkLabel: 'No cloned canonical human receptor or validated Kd',
    affinitySourceNote: 'Pollard & Pomfrett, Peptides 2001',
    selectivity: 'indirect_pleiotropic',
    receptorFamily: 'non_canonical',
  },
};

const DEFAULT_FALLBACK_META: CompoundPharmacologyMeta = {
  mechanisms: ['indirect_pathway'],
  primaryMoaLabel: 'Investigational Peptide Modulator',
  affinityTier: 'indirect_non_canonical',
  potencyNm: null,
  affinityBenchmarkLabel: 'Receptor affinity uncharacterized',
  affinitySourceNote: 'Preclinical literature',
  selectivity: 'indirect_pleiotropic',
  receptorFamily: 'non_canonical',
};

export function getCompoundPharmacologyMeta(compound: PeptideCompound): CompoundPharmacologyMeta {
  return COMPOUND_PHARMACOLOGY_MAP[compound.id] ?? DEFAULT_FALLBACK_META;
}

export interface MultiCriteriaFilterState {
  searchQuery: string;
  regulatoryFilter: 'all' | RegulatoryStatus | 'grade_a';
  mechanisms: MechanismCategoryId[];
  mechanismMatchMode: 'any' | 'all';
  affinityTiers: AffinityTierId[];
  maxPotencyNm: number | null; // null = no potency ceiling
  includeIndirectWithPotencyCap: boolean;
  receptorFamily: ReceptorFamilyId;
  receptorQuery: string; // exact/substring receptor match from selector
  selectivities: ReceptorSelectivityId[];
  targetSystems: BodySystemId[];
  sortBy: CompoundSortOption;
}

export const DEFAULT_MULTI_CRITERIA_FILTER: MultiCriteriaFilterState = {
  searchQuery: '',
  regulatoryFilter: 'all',
  mechanisms: [],
  mechanismMatchMode: 'any',
  affinityTiers: [],
  maxPotencyNm: null,
  includeIndirectWithPotencyCap: false,
  receptorFamily: 'all',
  receptorQuery: '',
  selectivities: [],
  targetSystems: [],
  sortBy: 'catalog',
};

export interface ResearchFilterPreset {
  id: string;
  label: string;
  description: string;
  patch: Partial<MultiCriteriaFilterState>;
}

export const RESEARCH_FILTER_PRESETS: ResearchFilterPreset[] = [
  {
    id: 'high_affinity_gpcr',
    label: 'High-Affinity GPCRs (≤ 1 nM)',
    description: 'Picomolar and sub-nanomolar direct GPCR agonists',
    patch: {
      mechanisms: ['gpcr_agonist'],
      affinityTiers: ['picomolar', 'sub_nanomolar'],
      maxPotencyNm: 1,
      includeIndirectWithPotencyCap: false,
      sortBy: 'affinity_desc',
    },
  },
  {
    id: 'poly_incretin',
    label: 'Poly-Receptor Incretins',
    description: 'Dual and triple incretin/amylin co-agonists',
    patch: {
      mechanisms: ['poly_receptor', 'incretin_metabolic'],
      mechanismMatchMode: 'all',
      sortBy: 'affinity_desc',
    },
  },
  {
    id: 'somatotropic_axis',
    label: 'Somatotropic / GH Axis',
    description: 'GHRHR, GHSR-1a, SSTR, and hGH fragment pathways',
    patch: {
      mechanisms: ['somatotropic_axis'],
      sortBy: 'affinity_desc',
    },
  },
  {
    id: 'tissue_immune',
    label: 'Tissue & Immune Repair',
    description: 'Bone, vascular, ECM, and immunomodulatory peptides',
    patch: {
      mechanisms: ['tissue_vascular_bone', 'immunomodulatory_antimicrobial'],
      mechanismMatchMode: 'any',
      sortBy: 'evidence_desc',
    },
  },
  {
    id: 'cns_neuro',
    label: 'CNS & Neuroendocrine',
    description: 'Melanocortin, hypothalamic, and neuropeptide ligands',
    patch: {
      mechanisms: ['cns_neuropeptide', 'melanocortin_neuroendocrine'],
      mechanismMatchMode: 'any',
      sortBy: 'affinity_desc',
    },
  },
];

const EVIDENCE_RANK: Record<EvidenceGrade, number> = {
  A: 4,
  B: 3,
  C: 2,
  D: 1,
};

export function countActiveCriteria(state: MultiCriteriaFilterState): number {
  let count = 0;
  if (state.searchQuery.trim()) count += 1;
  if (state.regulatoryFilter !== 'all') count += 1;
  if (state.mechanisms.length > 0) count += state.mechanisms.length;
  if (state.affinityTiers.length > 0) count += state.affinityTiers.length;
  if (state.maxPotencyNm !== null) count += 1;
  if (state.receptorFamily !== 'all') count += 1;
  if (state.receptorQuery.trim()) count += 1;
  if (state.selectivities.length > 0) count += state.selectivities.length;
  if (state.targetSystems.length > 0) count += state.targetSystems.length;
  return count;
}

export function extractAvailableReceptors(compounds: PeptideCompound[]): string[] {
  const counts = new Map<string, number>();
  for (const c of compounds) {
    for (const r of c.primaryReceptors) {
      const normalized = r.split('(')[0].trim();
      if (normalized.length <= 24) {
        counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
      }
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

export function filterAndSortCompounds(
  compounds: PeptideCompound[],
  state: MultiCriteriaFilterState
): PeptideCompound[] {
  const q = state.searchQuery.trim().toLowerCase();
  const rq = state.receptorQuery.trim().toLowerCase();

  const matched = compounds.filter((c) => {
    const meta = getCompoundPharmacologyMeta(c);

    // 1. Regulatory / evidence quick tab
    if (state.regulatoryFilter === 'approved_rx' && c.regulatoryStatus !== 'approved_rx') {
      return false;
    }
    if (state.regulatoryFilter === 'investigational' && c.regulatoryStatus !== 'investigational') {
      return false;
    }
    if (state.regulatoryFilter === 'grade_a' && c.evidenceGrade !== 'A') {
      return false;
    }

    // 2. Mechanism of action multi-select (AND / OR)
    if (state.mechanisms.length > 0) {
      if (state.mechanismMatchMode === 'all') {
        const hasAll = state.mechanisms.every((m) => meta.mechanisms.includes(m));
        if (!hasAll) return false;
      } else {
        const hasAny = state.mechanisms.some((m) => meta.mechanisms.includes(m));
        if (!hasAny) return false;
      }
    }

    // 3. Affinity Tier multi-select
    if (state.affinityTiers.length > 0 && !state.affinityTiers.includes(meta.affinityTier)) {
      return false;
    }

    // 4. Potency threshold ceiling (nM)
    if (state.maxPotencyNm !== null) {
      if (meta.potencyNm === null) {
        if (!state.includeIndirectWithPotencyCap) return false;
      } else if (meta.potencyNm > state.maxPotencyNm) {
        return false;
      }
    }

    // 5. Receptor family filter
    if (state.receptorFamily !== 'all' && meta.receptorFamily !== state.receptorFamily) {
      return false;
    }

    // 6. Specific receptor target filter
    if (rq) {
      const hitsReceptor = c.primaryReceptors.some((r) => r.toLowerCase().includes(rq));
      if (!hitsReceptor) return false;
    }

    // 7. Receptor selectivity profile
    if (state.selectivities.length > 0 && !state.selectivities.includes(meta.selectivity)) {
      return false;
    }

    // 8. Target body system
    if (
      state.targetSystems.length > 0 &&
      !state.targetSystems.some((sys) => c.targetSystems.includes(sys))
    ) {
      return false;
    }

    // 9. Text search across name, class, aliases, receptors, and mechanism text
    if (q) {
      const hitsSearch =
        c.name.toLowerCase().includes(q) ||
        c.pharmacologicalClass.toLowerCase().includes(q) ||
        c.aliases.some((a) => a.toLowerCase().includes(q)) ||
        c.primaryReceptors.some((r) => r.toLowerCase().includes(q)) ||
        c.mechanismSummary.toLowerCase().includes(q) ||
        meta.primaryMoaLabel.toLowerCase().includes(q) ||
        meta.affinityBenchmarkLabel.toLowerCase().includes(q);
      if (!hitsSearch) return false;
    }

    return true;
  });

  if (state.sortBy === 'catalog') {
    return matched;
  }

  return [...matched].sort((a, b) => {
    const ma = getCompoundPharmacologyMeta(a);
    const mb = getCompoundPharmacologyMeta(b);

    if (state.sortBy === 'affinity_desc') {
      const pa = ma.potencyNm ?? Number.POSITIVE_INFINITY;
      const pb = mb.potencyNm ?? Number.POSITIVE_INFINITY;
      if (pa !== pb) return pa - pb;
      return EVIDENCE_RANK[b.evidenceGrade] - EVIDENCE_RANK[a.evidenceGrade];
    }

    if (state.sortBy === 'evidence_desc') {
      const diff = EVIDENCE_RANK[b.evidenceGrade] - EVIDENCE_RANK[a.evidenceGrade];
      if (diff !== 0) return diff;
      const pa = ma.potencyNm ?? Number.POSITIVE_INFINITY;
      const pb = mb.potencyNm ?? Number.POSITIVE_INFINITY;
      return pa - pb;
    }

    if (state.sortBy === 'mw_asc') {
      return a.molecularWeightDa - b.molecularWeightDa;
    }

    if (state.sortBy === 'mw_desc') {
      return b.molecularWeightDa - a.molecularWeightDa;
    }

    return 0;
  });
}
