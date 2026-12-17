import type { DietaryPattern, GiSensitivity, ResearchGoal } from '../types/peptide';

export interface DietaryPatternGuide {
  id: DietaryPattern;
  label: string;
  summary: string;
  proteinAnchors: string[];
  fiberAndCarbPairings: string[];
  fatAndPrepGuidance: string;
  clinicianDiscussionNote: string;
}

export interface GiSensitivityGuide {
  id: GiSensitivity;
  label: string;
  mealCadence: string;
  fluidTimingRule: string;
  cookingAdjustments: string[];
  escalationReminder: string;
}

export interface ResearchGoalNutritionGuide {
  id: ResearchGoal;
  label: string;
  nutritionalPriority: string;
  keyHabitPillars: string[];
  suggestedProteinPerKg: string;
}

export interface MicronutrientGuide {
  foodSources: string;
  educationalRole: string;
}

export const DIETARY_PATTERN_GUIDES: Record<DietaryPattern, DietaryPatternGuide> = {
  balanced_whole_foods: {
    id: 'balanced_whole_foods',
    label: 'Balanced Whole Foods',
    summary:
      'Prioritizes steady blood glucose, distributed lean protein at every eating window, and minimally processed fiber and micronutrient sources.',
    proteinAnchors: [
      'Eggs, plain Greek yogurt, cottage cheese, poultry breast, wild fish',
      'Edamame, lentils, firm tofu, or strained whey/soy isolate when appetite is low',
    ],
    fiberAndCarbPairings: [
      'Rolled oats, chia seeds, quinoa, berries, and well-cooked root or cruciferous vegetables',
      'Pair carbohydrates with protein and modest healthy fat to blunt post-meal glucose swings',
    ],
    fatAndPrepGuidance:
      'Use moderate olive oil or avocado; avoid heavy frying or creamy sauces on days with slowed gastric emptying.',
    clinicianDiscussionNote:
      'Balanced whole-food intake helps establish a clean dietary baseline when reviewing metabolic or GI labs with a clinician.',
  },
  high_protein: {
    id: 'high_protein',
    label: 'High-Protein Lean Preservation',
    summary:
      'Focuses on achieving a high leucine and essential amino acid density within smaller meal volumes to protect skeletal muscle during appetite suppression or recovery.',
    proteinAnchors: [
      '25–40 g high-PDCAAS protein per anchor (chicken, white fish, egg whites + whole egg, skyr)',
      'Liquid or soft protein options (bone broth + collagen-paired complete protein, kefir smoothies) if solid volume feels heavy',
    ],
    fiberAndCarbPairings: [
      'Compact soluble fibers (psyllium-paired oats, steamed zucchini, stewed berries) to offset constipation risk from lower total food mass',
      'Time slow-digesting complex carbs around resistance training or morning activity',
    ],
    fatAndPrepGuidance:
      'Keep protein preparation lean (poached, baked, grilled) so dietary fat does not crowd out protein capacity.',
    clinicianDiscussionNote:
      'Verify individualized protein targets with a physician or registered dietitian, especially if any renal impairment is present.',
  },
  mediterranean: {
    id: 'mediterranean',
    label: 'Mediterranean Anti-Inflammatory',
    summary:
      'Emphasizes omega-3-rich seafood, extra-virgin olive oil, legumes, herbs, and polyphenol-rich produce to support cardiometabolic and endothelial health.',
    proteinAnchors: [
      'Salmon, sardines, mackerel, legumes, strained yogurt, and skinless poultry',
      'Combine plant proteins (chickpeas + tahini or lentils + grains) when appetite permits larger portions',
    ],
    fiberAndCarbPairings: [
      'Cooked greens, tomatoes, artichokes, barley, farro, and citrus',
      'Gradually scale legume portions alongside extra water to support digestive tolerance',
    ],
    fatAndPrepGuidance:
      'Extra-virgin olive oil and nuts provide beneficial monounsaturated fats, though portion size should be moderated during active nausea.',
    clinicianDiscussionNote:
      'Discuss triglyceride, hs-CRP, and omega-3 status with your clinician when tracking vascular or cardiometabolic pathways.',
  },
  plant_forward: {
    id: 'plant_forward',
    label: 'Plant-Forward',
    summary:
      'Centers on digestible plant proteins, mineral-dense seeds, and targeted attention to micronutrients (B12, iron, zinc, omega-3) that can dip when total intake drops.',
    proteinAnchors: [
      'Extra-firm tofu, tempeh, edamame, lupini beans, seitan, and pea/soy protein blends',
      'Fortified soy yogurt or nutritional yeast to boost protein and B-vitamin density in small portions',
    ],
    fiberAndCarbPairings: [
      'Favor peeled/cooked vegetables, red lentils, and soaked oats over raw cruciferous salads if bloating occurs',
      'Pair iron-rich legumes with vitamin C (lemon, bell pepper) to aid non-heme iron absorption',
    ],
    fatAndPrepGuidance:
      'Use ground flax, chia, or walnut oil for ALA omega-3s; discuss algae-based EPA/DHA with a dietitian.',
    clinicianDiscussionNote:
      'Ask your clinician about periodic Vitamin B12, ferritin, and zinc panels if appetite suppression narrows total food variety.',
  },
  gi_gentle: {
    id: 'gi_gentle',
    label: 'GI-Gentle Soft & Low-Fat',
    summary:
      'Structured for slowed gastric emptying or upper-GI sensitivity: prioritizes soft textures, low meal fat, warm liquids, and upright posture.',
    proteinAnchors: [
      'Soft-scrambled eggs, poached white fish, smooth Greek yogurt, silken tofu, or clear protein broths',
      'Smaller 15–25 g protein servings spaced every 3–4 hours rather than large dense steaks or shakes',
    ],
    fiberAndCarbPairings: [
      'Cooked white or jasmine rice, sourdough toast, mashed sweet potato, bananas, and well-cooked carrots',
      'Hold raw salads, popcorn, carbonated drinks, and greasy foods during sensitive flares',
    ],
    fatAndPrepGuidance:
      'Keep added fats minimal (<=10–12 g per meal) and avoid spicy, acidic, or very cold foods on sensitive days.',
    clinicianDiscussionNote:
      'If persistent vomiting, inability to keep fluids down, or severe epigastric pain occurs, seek prompt medical evaluation.',
  },
};

export const GI_SENSITIVITY_GUIDES: Record<GiSensitivity, GiSensitivityGuide> = {
  low: {
    id: 'low',
    label: 'Low GI Sensitivity',
    mealCadence: '3 balanced meals + 1 optional protein/hydration snack spaced 4–5 hours apart.',
    fluidTimingRule: 'Drink steadily throughout the day; moderate fluids with meals are typically well tolerated.',
    cookingAdjustments: [
      'Mix raw and cooked vegetables freely while maintaining steady soluble and insoluble fiber.',
      'Include standard whole-food healthy fats (olive oil, nuts, avocado) in balanced portions.',
    ],
    escalationReminder: 'Still avoid late heavy meals within 2–3 hours of bedtime to protect sleep quality.',
  },
  moderate: {
    id: 'moderate',
    label: 'Moderate GI Sensitivity',
    mealCadence: '4 smaller, nutrient-dense eating windows (50–70% typical plate volume) every 3.5–4 hours.',
    fluidTimingRule: 'Sip 75% of daily fluids between meals (30 min before or after solids) to avoid stomach overfilling.',
    cookingAdjustments: [
      'Favor steamed, poached, or slow-cooked preparations over fried, blackened, or heavily spiced dishes.',
      'Introduce soluble fiber (oats, chia pudding, peeled squash) gradually alongside extra electrolyte fluids.',
    ],
    escalationReminder: 'Pause eating at the first signal of early satiety; leftover portions can be saved safely for later.',
  },
  high: {
    id: 'high',
    label: 'High GI Sensitivity',
    mealCadence: '4–5 compact, soft-textured mini-meals focusing on protein and hydration first.',
    fluidTimingRule: 'Take small sips of room-temperature electrolyte fluid every 20–30 minutes; avoid chugging or carbonation.',
    cookingAdjustments: [
      'Keep meals low in fat and low in insoluble roughage (choose soups, soft eggs, yogurt, fish, mashed starches).',
      'Remain upright for at least 45–60 minutes after eating and finish evening intake 3+ hours before lying down.',
    ],
    escalationReminder:
      'Persistent nausea preventing fluid retention, dark urine, or severe abdominal pain warrants prompt clinician contact.',
  },
};

export const RESEARCH_GOAL_GUIDES: Record<ResearchGoal, ResearchGoalNutritionGuide> = {
  metabolic_health: {
    id: 'metabolic_health',
    label: 'Metabolic & Incretin Science',
    nutritionalPriority:
      'Preserve fat-free lean mass, prevent dehydration/orthostasis during reduced appetite, and stabilize post-prandial glycemic curves.',
    keyHabitPillars: [
      'Anchor every meal with 25–35 g complete protein before starches.',
      'Combine resistance exercise 2–3x weekly with adequate daily protein.',
      'Maintain electrolyte-supported hydration rather than plain water alone when intake drops.',
    ],
    suggestedProteinPerKg: '1.2–1.6 g/kg reference body weight (clinician-verified)',
  },
  tissue_recovery: {
    id: 'tissue_recovery',
    label: 'Tissue & Musculoskeletal Nutrition',
    nutritionalPriority:
      'Supply structural amino acids (glycine, proline, leucine) and enzymatic cofactors (vitamin C, zinc, copper) needed for extracellular matrix remodeling.',
    keyHabitPillars: [
      'Include vitamin C-rich produce alongside collagen/glycine or complete protein meals.',
      'Avoid severe caloric deficits that blunt tendon, bone, and muscle protein synthesis.',
      'Prioritize omega-3 fatty acids and colorful polyphenols over ultra-processed foods.',
    ],
    suggestedProteinPerKg: '1.4–1.8 g/kg reference body weight (clinician-verified)',
  },
  longevity_science: {
    id: 'longevity_science',
    label: 'Endocrine & Aging Evidence',
    nutritionalPriority:
      'Balance nutrient density, micronutrient adequacy (B-vitamins, magnesium, vitamin D), and gentle overnight fasting windows without under-fueling.',
    keyHabitPillars: [
      'Emphasize polyphenol-rich plants, omega-3s, and adequate mineral intake.',
      'Keep an intentional 12-hour overnight digestive rest window if tolerated.',
      'Monitor energy, sleep architecture, and lean mass markers periodically.',
    ],
    suggestedProteinPerKg: '1.1–1.4 g/kg reference body weight (clinician-verified)',
  },
  clinician_prep: {
    id: 'clinician_prep',
    label: 'Clinician Discussion Prep',
    nutritionalPriority:
      'Document baseline hydration, protein consistency, digestive tolerance, and food-related symptom triggers to make medical visits actionable.',
    keyHabitPillars: [
      'Log daily fluid, protein, and GI comfort trends ahead of follow-up labs.',
      'Note specific foods or meal timings that worsen reflux, bloating, or fatigue.',
      'Bring micronutrient and medication-timing questions into your Clinician Brief.',
    ],
    suggestedProteinPerKg: '1.0–1.4 g/kg reference body weight (clinician-verified)',
  },
};

export const MICRONUTRIENT_REFERENCE: Record<string, MicronutrientGuide> = {
  'Vitamin B12': {
    foodSources: 'Shellfish, salmon, eggs, dairy, fortified nutritional yeast or plant milks',
    educationalRole: 'Supports red blood cell formation and nerve function; absorption may warrant monitoring during reduced intake.',
  },
  Iron: {
    foodSources: 'Lean beef, sardines, lentils, spinach, pumpkin seeds (pair plant sources with vitamin C)',
    educationalRole: 'Essential for oxygen transport and energy; discuss ferritin/CBC labs before supplementing.',
  },
  Magnesium: {
    foodSources: 'Pumpkin seeds, almonds, cooked spinach, black beans, oats, dark chocolate',
    educationalRole: 'Cofactor in ATP metabolism, neuromuscular relaxation, and regular bowel motility.',
  },
  Potassium: {
    foodSources: 'Baked potato, banana, cooked Swiss chard, avocado, coconut water, yogurt',
    educationalRole: 'Key intracellular electrolyte supporting fluid balance and healthy blood pressure.',
  },
  'Vitamin D': {
    foodSources: 'Fatty fish (salmon, trout), UV-exposed mushrooms, fortified dairy/plant milks, safe sunlight',
    educationalRole: 'Regulates calcium balance, bone mineralization, and immune signaling; verify via serum 25(OH)D.',
  },
  Calcium: {
    foodSources: 'Greek yogurt, kefir, tofu set with calcium, fortified plant milk, canned sardines with bones',
    educationalRole: 'Supports bone mineral density; food-first intake is preferred unless a clinician advises otherwise.',
  },
  Zinc: {
    foodSources: 'Oysters, lean poultry, chickpeas, hemp seeds, cashews',
    educationalRole: 'Supports protein synthesis, immune function, and tissue repair; avoid excess zinc without copper balance.',
  },
  Copper: {
    foodSources: 'Cashews, sunflower seeds, lentils, shiitake mushrooms, dark chocolate',
    educationalRole: 'Required cofactor for lysyl oxidase in collagen cross-linking and iron metabolism.',
  },
  'Dietary Copper Balance': {
    foodSources: 'Cashews, sesame/sunflower seeds, lentils, cocoa, shiitake mushrooms',
    educationalRole: 'Balances zinc intake and supports connective tissue cross-linking pathways.',
  },
  'Vitamin C': {
    foodSources: 'Bell peppers, kiwi, strawberries, citrus, steamed broccoli',
    educationalRole: 'Antioxidant and direct enzymatic cofactor for prolyl/lysyl hydroxylase in collagen formation.',
  },
  'Glycine / Proline': {
    foodSources: 'Slow-simmered broth, gelatin, poultry skin/connective cuts, soy, seeds',
    educationalRole: 'Structural amino acids comprising ~40–50% of collagen triple-helix composition.',
  },
  Glycine: {
    foodSources: 'Bone broth, lean meat, soy foods, pumpkin seeds, legumes',
    educationalRole: 'Primary structural amino acid in collagen and glutathione synthesis.',
  },
  Folate: {
    foodSources: 'Lentils, asparagus, cooked leafy greens, edamame, avocado',
    educationalRole: 'Supports DNA synthesis, methylation, and homocysteine metabolism.',
  },
  Chromium: {
    foodSources: 'Broccoli, whole grains, green beans, brewer’s yeast, lean meats',
    educationalRole: 'Trace mineral studied in insulin signaling pathways; whole-food sources are sufficient for most adults.',
  },
  Fiber: {
    foodSources: 'Oats, chia seeds, psyllium, berries, lentils, cooked vegetables',
    educationalRole: 'Supports GI motility, satiety signaling, and short-chain fatty acid production.',
  },
  'B-Complex': {
    foodSources: 'Whole grains, eggs, legumes, poultry, nutritional yeast, leafy greens',
    educationalRole: 'Coenzymes across cellular energy production and amino acid turnover.',
  },
  'Vitamin B6': {
    foodSources: 'Chickpeas, salmon, poultry, potatoes, bananas',
    educationalRole: 'Involved in neurotransmitter synthesis and amino acid metabolism.',
  },
  Electrolytes: {
    foodSources: 'Broth, salted whole foods, citrus + pinch of sea salt, dairy, potassium-rich produce',
    educationalRole: 'Maintains plasma volume and prevents orthostatic lightheadedness during lower food volume.',
  },
  'Sodium / Electrolyte Balance': {
    foodSources: 'Lightly salted broths, mineral water, potassium-rich produce (adjust for blood pressure)',
    educationalRole: 'Supports fluid retention and nerve signaling; personalize sodium limits with your clinician.',
  },
  'Serum Sodium Balance': {
    foodSources: 'Balanced dietary fluids and electrolytes per physician guidance',
    educationalRole: 'Avoid excessive plain water overloading without clinician guidance when vasopressin pathways are involved.',
  },
  'Omega-3 EPA/DHA': {
    foodSources: 'Wild salmon, sardines, mackerel, herring, or algae-derived EPA/DHA',
    educationalRole: 'Supports cell membrane fluidity, endothelial signaling, and resolution of inflammation.',
  },
  'Omega-3 DHA': {
    foodSources: 'Salmon, trout, sardines, fortified eggs, algae oil',
    educationalRole: 'Primary structural omega-3 fatty acid enriched in neural and retinal membranes.',
  },
  Choline: {
    foodSources: 'Egg yolks, soybeans, edamame, cod, cruciferous vegetables',
    educationalRole: 'Precursor for acetylcholine and membrane phospholipids.',
  },
  Selenium: {
    foodSources: 'Brazil nuts (1–2/day), tuna, sardines, eggs, sunflower seeds',
    educationalRole: 'Supports thyroid deiodinase enzymes and glutathione peroxidase antioxidant defense.',
  },
  'CoQ10-Supporting B Vitamins': {
    foodSources: 'Whole grains, organ/lean meats, fatty fish, sesame seeds, spinach',
    educationalRole: 'Supports mitochondrial electron transport chain cofactor pathways.',
  },
  'Vitamin K': {
    foodSources: 'Cooked kale, spinach, broccoli, fermented foods (natto), olive oil',
    educationalRole: 'Supports osteocalcin activation and coagulation balance (review with clinician if on warfarin).',
  },
  'Calcium (Physician-Guided)': {
    foodSources: 'Yogurt, calcium-set tofu, sardines, fortified plant beverages',
    educationalRole: 'Important to review dietary vs total calcium with a prescriber for bone-active therapies.',
  },
  'Fat-Soluble Vitamins (A/E/K)': {
    foodSources: 'Sweet potato, spinach, almonds, avocado, olive oil, eggs',
    educationalRole: 'Require small amounts of dietary fat for optimal intestinal micelle absorption.',
  },
};

export function getMicronutrientGuide(name: string): MicronutrientGuide {
  return (
    MICRONUTRIENT_REFERENCE[name] ?? {
      foodSources: 'Varied whole foods, lean proteins, legumes, seeds, and cooked produce',
      educationalRole: 'Discuss individualized dietary adequacy or serum lab screening with your clinician or registered dietitian.',
    }
  );
}

export function estimateSupportiveTargets(
  weightKg: number,
  goal: ResearchGoal
): { proteinGrams: number; hydrationLiters: number; proteinRangeText: string } {
  if (!Number.isFinite(weightKg) || weightKg <= 0) {
    throw new RangeError('Weight must be a finite positive number.');
  }
  const safeWeight = Math.min(180, Math.max(40, weightKg));
  const multiplier =
    goal === 'tissue_recovery'
      ? 1.5
      : goal === 'metabolic_health'
        ? 1.4
        : goal === 'longevity_science'
          ? 1.25
          : 1.2;
  const proteinGrams = Math.min(300, Math.max(45, Math.round((safeWeight * multiplier) / 5) * 5));
  const hydrationLiters = Number(
    Math.min(5.0, Math.max(1.5, safeWeight * 0.033)).toFixed(1)
  );
  const low = Math.round(safeWeight * (multiplier - 0.15));
  const high = Math.round(safeWeight * (multiplier + 0.15));
  return {
    proteinGrams,
    hydrationLiters,
    proteinRangeText: `${low}–${high} g/day`,
  };
}
