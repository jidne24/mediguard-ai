import type { AnalysisRequest, AnalysisResult, Medicine, Profile } from '@/types';


const INDICATION_LABELS: Record<string, string> = {
  acidity: 'Acid reflux or heartburn relief',
  allergy: 'Allergy symptom relief',
  asthma: 'Asthma symptom relief',
  diabetes: 'Blood sugar control support',
  fever: 'Fever reduction',
  heart_protection: 'Heart protection when prescribed',
  high_blood_pressure: 'Blood pressure control',
  infection: 'Bacterial infection treatment',
  inflammation: 'Inflammation relief',
  itching: 'Itching relief',
  pain: 'Pain relief',
  reflux: 'Reflux symptom relief',
  runny_nose: 'Runny nose relief',
  sleep_support: 'Short-term sleep support',
  wheezing: 'Wheezing relief',
};

const WARNING_NOTES: Record<string, string> = {
  drowsiness: 'May cause drowsiness or slower reaction time.',
  kidney_caution: 'Use caution if you have kidney disease.',
  ulcer_caution: 'Use caution with ulcer or stomach bleeding history.',
  pregnancy_caution: 'Use caution during pregnancy.',
  liver_caution: 'Use caution if you have liver disease.',
  bleeding_caution: 'Use caution if you have bleeding risks.',
  allergy_caution: 'Stop and seek help if you develop an allergic reaction.',
  long_term_caution: 'Avoid long-term use without clinician guidance.',
  dizziness: 'May cause dizziness or lightheadedness.',
  heart_caution: 'Use caution if you have heart rhythm issues.',
};

function normalizeValue(value: string) {
  return value.trim().toLowerCase();
}

function getCurrentMedicines(profile: Profile, allMedicines: Medicine[]) {
  return profile.currentMedicineIds
    .map((id) => allMedicines.find((medicine) => medicine.id === id))
    .filter(Boolean) as Medicine[];
}

function mapIndications(tags: string[]) {
  return tags
    .map((tag) => INDICATION_LABELS[tag] ?? tag.replace(/_/g, ' '))
    .slice(0, 5);
}

function buildSafeUsageNotes(medicine: Medicine) {
  const notes: string[] = [];
  if (medicine.displayNotes?.length) {
    notes.push(...medicine.displayNotes);
  }
  for (const tag of medicine.warningTags) {
    const note = WARNING_NOTES[tag];
    if (note && !notes.includes(note)) {
      notes.push(note);
    }
  }
  return notes.slice(0, 5);
}

export async function analyze(
  request: AnalysisRequest,
  profile: Profile,
  medicine: Medicine,
  allMedicines: Medicine[],
): Promise<AnalysisResult> {
  const reasons: AnalysisResult['reasons'] = [];
  let hasRed = false;
  let hasYellow = false;

  const currentMedicines = getCurrentMedicines(profile, allMedicines);
  const currentIngredients = new Set(
    currentMedicines.flatMap((item) => item.ingredients.map((ing) => normalizeValue(ing.name))),
  );
  const selectedIngredients = medicine.ingredients.map((ing) => normalizeValue(ing.name));

  const duplicateIngredients = selectedIngredients.filter((name) => currentIngredients.has(name));
  if (duplicateIngredients.length > 0) {
    reasons.push({
      type: 'DUPLICATE',
      message: `Already taking a medicine with ${duplicateIngredients.join(', ')}.`,
    });
    hasYellow = true;
  }

  if (profile.currentMedicineIds.includes(medicine.id)) {
    reasons.push({
      type: 'DUPLICATE',
      message: 'This medicine is already in the current medicines list.',
    });
    hasYellow = true;
  }

  const hasCkd = profile.conditions.includes('ckd');
  const hasUlcer = profile.conditions.includes('ulcer');
  const hasLiverDisease = profile.conditions.includes('liver_disease');
  const isElderly = profile.ageGroup === 'elderly';

  if (medicine.classTags.includes('nsaid') && (hasCkd || hasUlcer)) {
    reasons.push({
      type: 'CONDITION',
      message: 'NSAIDs can worsen kidney disease or ulcer risk for this profile.',
    });
    hasRed = true;
  }

  if (medicine.warningTags.includes('kidney_caution') && hasCkd) {
    reasons.push({
      type: 'CONDITION',
      message: 'Kidney disease requires extra caution with this medicine.',
    });
    hasRed = true;
  }

  if (medicine.warningTags.includes('ulcer_caution') && hasUlcer) {
    reasons.push({
      type: 'CONDITION',
      message: 'Ulcer history increases stomach risk for this medicine.',
    });
    hasRed = true;
  }

  if (medicine.warningTags.includes('liver_caution') && hasLiverDisease) {
    reasons.push({
      type: 'CAUTION',
      message: 'Liver disease may require dose adjustment or alternatives.',
    });
    hasYellow = true;
  }

  if (medicine.warningTags.includes('drowsiness') && isElderly) {
    reasons.push({
      type: 'CAUTION',
      message: 'Sedating medicines can increase fall risk in older adults.',
    });
    hasYellow = true;
  }

  if (medicine.warningTags.includes('pregnancy_caution') && profile.pregnant === 'yes') {
    reasons.push({
      type: 'CONDITION',
      message: 'Pregnancy requires extra review before using this medicine.',
    });
    hasRed = true;
  }

  if (medicine.interactionTags?.length) {
    const interactionHits = medicine.interactionTags.filter((interaction) =>
      currentIngredients.has(normalizeValue(interaction.withIngredient)),
    );

    for (const interaction of interactionHits) {
      reasons.push({
        type: 'INTERACTION',
        message: interaction.message,
      });
      if (interaction.severity === 'high') {
        hasRed = true;
      } else {
        hasYellow = true;
      }
    }
  }

  if (!reasons.length) {
    reasons.push({
      type: 'UNKNOWN',
      message: 'No major conflicts found in the curated dataset for this profile.',
    });
  }

  const status: AnalysisResult['status'] = hasRed ? 'RED' : hasYellow ? 'YELLOW' : 'GREEN';
  const confidence: AnalysisResult['confidence'] =
    request.source === 'manual' ? 'HIGH' : request.ocrText ? 'MEDIUM' : 'LOW';

  const whatItsFor = mapIndications(medicine.indicationTags);
  const safeUsageNotes = buildSafeUsageNotes(medicine);

  const titleMap: Record<AnalysisResult['status'], string> = {
    GREEN: 'Looks compatible with this profile',
    YELLOW: 'Use caution with this profile',
    RED: 'Not recommended for this profile',
  };

  const actionMap: Record<AnalysisResult['status'], string> = {
    GREEN: 'Follow the label instructions and monitor for side effects.',
    YELLOW: 'Consider alternatives or confirm with a clinician or pharmacist.',
    RED: 'Avoid use until a clinician or pharmacist confirms it is safe.',
  };

  return {
    status,
    confidence,
    medicineSummary: {
      brand: medicine.brand,
      ingredients: medicine.ingredients.map((ing) => ing.name),
      indications: whatItsFor,
    },
    userSummary: {
      profileName: profile.name,
      keyConditions: profile.conditions,
      currentMeds: currentMedicines.map((item) => item.brand),
    },
    title: titleMap[status],
    whatItsFor,
    safeUsageNotes,
    reasons,
    recommendedAction: actionMap[status],
    disclaimers: [
      'Not medical advice. Always consult a healthcare professional.',
      'Based on a curated offline dataset, not live medical records.',
    ],
    generatedAt: new Date().toISOString(),
  };
}
