export type MedicineIngredient = {
  name: string;
  strength?: string;
};

export type MedicineInteraction = {
  withIngredient: string;
  severity: 'high' | 'medium' | 'low';
  message: string;
};

export type Medicine = {
  id: string;
  brand: string;
  aliases: string[];
  ingredients: MedicineIngredient[];
  classTags: string[];
  indicationTags: string[];
  warningTags: string[];
  interactionTags?: MedicineInteraction[];
  displayNotes?: string[];
  lastUpdated: string;
};
