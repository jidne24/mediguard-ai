export type Profile = {
  id: string;
  name: string;
  ageGroup: 'child' | 'adult' | 'elderly';
  sex: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  pregnant: 'yes' | 'no' | 'unknown';
  conditions: string[];
  currentMedicineIds: string[];
  createdAt: string;
  updatedAt: string;
};
