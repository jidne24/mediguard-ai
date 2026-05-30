import type { Medicine } from '@/types';

const LAST_UPDATED = '2026-05-30';

export const MEDICINES: Medicine[] = [
  {
    id: 'paracetamol',
    brand: 'Napa',
    aliases: ['acetaminophen', 'tylenol'],
    ingredients: [{ name: 'Paracetamol 500 mg', strength: '500 mg' }],
    classTags: ['analgesic', 'antipyretic'],
    indicationTags: ['fever', 'pain'],
    warningTags: ['liver_caution'],
    displayNotes: [
      'Use for short-term fever or pain only.',
      'Avoid alcohol if you have liver disease.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'ibuprofen',
    brand: 'G-Ibuprofen',
    aliases: ['advil', 'motrin'],
    ingredients: [{ name: 'Ibuprofen 400 mg', strength: '400 mg' }],
    classTags: ['nsaid', 'analgesic', 'antiinflammatory'],
    indicationTags: ['pain', 'fever', 'inflammation'],
    warningTags: ['kidney_caution', 'ulcer_caution'],
    displayNotes: [
      'Take with food to reduce stomach upset.',
      'Avoid if you have kidney disease or ulcer history.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'aspirin',
    brand: 'G-Aspirin',
    aliases: ['acetylsalicylic acid'],
    ingredients: [{ name: 'Aspirin 300 mg', strength: '325 mg' }],
    classTags: ['nsaid', 'antiplatelet'],
    indicationTags: ['pain', 'fever', 'heart_protection'],
    warningTags: ['bleeding_caution', 'ulcer_caution'],
    displayNotes: [
      'Take with food to reduce stomach upset.',
      'Avoid if you have bleeding disorders.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'amoxicillin',
    brand: 'G-Amoxicillin',
    aliases: ['amoxil'],
    ingredients: [{ name: 'Amoxicillin 500 mg', strength: '500 mg' }],
    classTags: ['antibiotic'],
    indicationTags: ['infection'],
    warningTags: ['allergy_caution'],
    displayNotes: [
      'Complete the full course if prescribed.',
      'Stop and seek help if you develop a rash.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'cetirizine',
    brand: 'Cetirizine',
    aliases: ['zyrtec'],
    ingredients: [{ name: 'Cetirizine Hydrochloride 10 mg', strength: '10 mg' }],
    classTags: ['antihistamine'],
    indicationTags: ['allergy', 'itching', 'runny_nose'],
    warningTags: ['drowsiness'],
    displayNotes: [
      'May cause mild drowsiness.',
      'Avoid alcohol if you feel sleepy.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'diphenhydramine',
    brand: 'Diphenhydramine',
    aliases: ['benadryl'],
    ingredients: [{ name: 'Diphenhydramine 25 mg', strength: '25 mg' }],
    classTags: ['antihistamine', 'sedating_antihistamine'],
    indicationTags: ['allergy', 'itching', 'sleep_support'],
    warningTags: ['drowsiness'],
    displayNotes: [
      'Can cause significant drowsiness.',
      'Avoid driving or operating machinery after use.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'anasec',
    brand: 'Anasec',
    aliases: ['prilosec'],
    ingredients: [{ name: 'Omeprazole 20 mg', strength: '20 mg' }],
    classTags: ['ppi'],
    indicationTags: ['acidity', 'heartburn', 'reflux'],
    warningTags: ['long_term_caution'],
    displayNotes: [
      'Take before meals for best effect.',
      'Use the lowest effective duration.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'benformin',
    brand: 'Benformin',
    aliases: ['glucophage'],
    ingredients: [{ name: 'Metformin Hydrochloride 500 mg', strength: '500 mg' }],
    classTags: ['antidiabetic'],
    indicationTags: ['diabetes'],
    warningTags: ['kidney_caution'],
    displayNotes: [
      'Take with meals to reduce stomach upset.',
      'Tell your clinician if you have kidney problems.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'amlodipine',
    brand: 'Amlodipine',
    aliases: ['norvasc'],
    ingredients: [{ name: 'Amlodipine 5 mg', strength: '5 mg' }],
    classTags: ['antihypertensive'],
    indicationTags: ['high_blood_pressure'],
    warningTags: ['dizziness'],
    displayNotes: [
      'May cause ankle swelling or dizziness.',
      'Stand up slowly if you feel lightheaded.',
    ],
    lastUpdated: LAST_UPDATED,
  },
  {
    id: 'albuterol',
    brand: 'Albuterol',
    aliases: ['salbutamol', 'ventolin'],
    ingredients: [{ name: 'Albuterol 100 mcg', strength: '100 mcg' }],
    classTags: ['bronchodilator'],
    indicationTags: ['wheezing', 'asthma'],
    warningTags: ['heart_caution'],
    displayNotes: [
      'Use only as directed for wheeze or tight chest.',
      'Seek care if breathing worsens.',
    ],
    lastUpdated: LAST_UPDATED,
  },
];

export function getMedicineById(id: string) {
  return MEDICINES.find((medicine) => medicine.id === id);
}

export function searchMedicines(query: string) {
  const normalized = normalizeText(query);
  if (!normalized) {
    return MEDICINES;
  }

  return MEDICINES.filter((medicine) => {
    const haystack = [medicine.brand, ...medicine.aliases].join(' ').toLowerCase();
    return haystack.includes(normalized);
  });
}

export function normalizeText(value: string) {
  return value.trim().toLowerCase();
}
