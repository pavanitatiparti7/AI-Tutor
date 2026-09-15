import { analyzeAndFindPattern, designPatterns, type DesignPattern } from '@/data/designPatterns';

interface RecommendationResponse {
  patternId?: string;
  patternName?: string;
  confidence?: number;
  reason?: string;
  alternativePatternId?: string;
}

export async function getPatternRecommendation(problemStatement: string): Promise<DesignPattern | null> {
  const trimmed = problemStatement.trim();

  if (!trimmed) {
    return null;
  }

  try {
    const response = await fetch('/.netlify/functions/recommendPattern', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ problemStatement: trimmed }),
    });

    if (!response.ok) {
      throw new Error('Recommendation request failed');
    }

    const data = (await response.json()) as RecommendationResponse;

    if (!data.patternId && !data.patternName) {
      throw new Error('Recommendation payload was invalid');
    }

    const pattern = designPatterns.find((candidate) => {
      const normalizedId = data.patternId?.toLowerCase();
      const normalizedName = data.patternName?.toLowerCase();
      return candidate.id.toLowerCase() === normalizedId || candidate.name.toLowerCase() === normalizedName;
    });

    if (pattern) {
      return pattern;
    }
  } catch {
    // Fall back to the existing rule-based engine when the AI service is unavailable.
  }

  return analyzeAndFindPattern(trimmed);
}
