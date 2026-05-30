import type { AnalysisResult } from '@/types';

export const EXPLAIN_FEATURE_ENABLED = false;

export type ExplainResponse = {
  summary: string;
  bullets: string[];
};

export async function generateFriendlySummary(
  analysis: AnalysisResult,
  language: 'en' | 'es' = 'en',
): Promise<ExplainResponse> {
  const summary =
    language === 'en'
      ? `${analysis.title}. ${analysis.recommendedAction}`
      : `${analysis.title}. ${analysis.recommendedAction}`;

  const bullets = [...analysis.reasons.map((reason) => reason.message)];

  return {
    summary,
    bullets,
  };
}
