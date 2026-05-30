export type AnalysisRequest = {
  profileId: string;
  medicineId: string;
  source: 'ocr' | 'manual';
  ocrText?: string;
  createdAt: string;
};

export type AnalysisResult = {
  status: 'GREEN' | 'YELLOW' | 'RED';
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  medicineSummary: {
    brand: string;
    ingredients: string[];
    indications: string[];
  };
  userSummary: {
    profileName: string;
    keyConditions: string[];
    currentMeds: string[];
  };
  title: string;
  whatItsFor: string[];
  safeUsageNotes: string[];
  reasons: {
    type: 'DUPLICATE' | 'INTERACTION' | 'CONDITION' | 'CAUTION' | 'UNKNOWN';
    message: string;
  }[];
  recommendedAction: string;
  disclaimers: string[];
  generatedAt: string;
};
