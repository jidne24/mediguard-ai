export const AGE_GROUP_OPTIONS = [
  { label: 'Child', value: 'child' },
  { label: 'Adult', value: 'adult' },
  { label: 'Elderly', value: 'elderly' },
] as const;

export const SEX_OPTIONS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
  { label: 'Prefer not to say', value: 'prefer_not_to_say' },
] as const;

export const PREGNANCY_OPTIONS = [
  { label: 'Yes', value: 'yes' },
  { label: 'No', value: 'no' },
  { label: 'Unknown', value: 'unknown' },
] as const;

export const CONDITION_OPTIONS = [
  { label: 'Kidney disease', value: 'ckd' },
  { label: 'Liver disease', value: 'liver_disease' },
  { label: 'Ulcer or GI bleed history', value: 'ulcer' },
  { label: 'Asthma', value: 'asthma' },
  { label: 'Hypertension', value: 'hypertension' },
  { label: 'Diabetes', value: 'diabetes' },
  { label: 'Heart rhythm issues', value: 'arrhythmia' },
  { label: 'Pregnancy planning', value: 'pregnancy_planning' },
  { label: 'Bleeding disorders', value: 'bleeding_disorder' },
  { label: 'Elderly frailty', value: 'frailty' },
] as const;
