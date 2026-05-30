import Fuse from 'fuse.js';

import type { Medicine } from '@/types';

export type OcrCandidate = {
  medicine: Medicine;
  score: number;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
};

export async function extractTextFromImage(imageUri: string) {
  if (!imageUri) {
    return '';
  }
  return '';
}

export function suggestMedicines(ocrText: string, medicines: Medicine[]) {
  const trimmed = ocrText.trim();
  if (!trimmed) {
    return [] as OcrCandidate[];
  }

  const fuse = new Fuse(medicines, {
    keys: ['brand', 'aliases'],
    includeScore: true,
    threshold: 0.4,
    ignoreLocation: true,
  });

  return fuse
    .search(trimmed)
    .slice(0, 3)
    .map((result) => {
      const score = result.score ?? 1;
      const confidence = score < 0.2 ? 'HIGH' : score < 0.35 ? 'MEDIUM' : 'LOW';
      return {
        medicine: result.item,
        score,
        confidence,
      } satisfies OcrCandidate;
    });
}
