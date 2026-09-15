import { designPatterns } from '../../src/data/designPatterns';

const geminiApiKey = process.env.GEMINI_API_KEY;
const geminiApiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent';

function getAvailablePatternList() {
  return designPatterns.map((pattern) => `${pattern.id} (${pattern.name})`).join(', ');
}

function isValidPatternId(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return designPatterns.some((pattern) => pattern.id.toLowerCase() === normalized);
}

function isValidPatternName(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return designPatterns.some((pattern) => pattern.name.toLowerCase() === normalized);
}

export const handler = async (event: any) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  if (!geminiApiKey) {
    return {
      statusCode: 503,
      body: JSON.stringify({ error: 'AI service is not configured' }),
    };
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const problemStatement = typeof body.problemStatement === 'string' ? body.problemStatement.trim() : '';

    if (!problemStatement) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Problem statement is required' }),
      };
    }

    const prompt = `You are a software design pattern recommendation assistant.
Analyze the user's software design problem and recommend exactly one design pattern from this list only: ${getAvailablePatternList()}.
Do not recommend anything outside this list.
Focus on the semantic intent of the problem, including object relationships, creation requirements, structural constraints, behavioral needs, flexibility, extensibility, coupling, and communication requirements.
Return valid JSON with exactly these fields:
{
  "patternId": "<one of the existing pattern IDs>",
  "patternName": "<matching pattern name>",
  "confidence": 0.0-1.0,
  "reason": "short explanation",
  "alternativePatternId": "<existing pattern ID or null>"
}
The user problem is: ${problemStatement}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(`${geminiApiUrl}?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              patternId: { type: 'STRING' },
              patternName: { type: 'STRING' },
              confidence: { type: 'NUMBER' },
              reason: { type: 'STRING' },
              alternativePatternId: { type: 'STRING' },
            },
            required: ['patternId', 'patternName', 'confidence', 'reason'],
          },
        },
      }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('Gemini request failed');
    }

    const payload = await response.json();
    const text = payload?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error('Gemini response was empty');
    }

    const parsed = JSON.parse(text);

    const patternId = typeof parsed.patternId === 'string' ? parsed.patternId.trim() : '';
    const patternName = typeof parsed.patternName === 'string' ? parsed.patternName.trim() : '';
    const confidence = typeof parsed.confidence === 'number' ? parsed.confidence : 0;
    const reason = typeof parsed.reason === 'string' ? parsed.reason.trim() : '';
    const alternativePatternId = typeof parsed.alternativePatternId === 'string' ? parsed.alternativePatternId.trim() : '';

    if (!isValidPatternId(patternId) && !isValidPatternName(patternName)) {
      throw new Error('AI returned an invalid pattern');
    }

    if (confidence < 0 || confidence > 1) {
      throw new Error('AI confidence was out of range');
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        patternId: isValidPatternId(patternId) ? patternId : designPatterns.find((pattern) => pattern.name.toLowerCase() === patternName.toLowerCase())?.id,
        patternName: isValidPatternName(patternName) ? patternName : designPatterns.find((pattern) => pattern.id.toLowerCase() === patternId.toLowerCase())?.name,
        confidence,
        reason,
        alternativePatternId: isValidPatternId(alternativePatternId) ? alternativePatternId : null,
      }),
    };
  } catch {
    return {
      statusCode: 502,
      body: JSON.stringify({ error: 'AI recommendation failed' }),
    };
  }
};
