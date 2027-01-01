import { Type } from '@google/genai';

export const ALLOWED_FORMATS = ['Song', 'Short film', 'Music video', 'Podcast'];
export const ALLOWED_GENRES = [
  'Indie',
  'Hip-hop',
  'Electronic',
  'Pop',
  'Alternative',
  'Cinematic',
  'Documentary',
  'Other',
];
export const ALLOWED_MOODS = [
  'Dreamy',
  'Nostalgic',
  'Energetic',
  'Mysterious',
  'Emotional',
  'Dark',
  'Hopeful',
  'Playful',
];
export const ALLOWED_PLATFORMS = ['YouTube', 'YouTube Shorts', 'Instagram'];

export class ServiceError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR', details = null) {
    super(message);
    this.name = 'ServiceError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    titles: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Exactly 5 compelling, click-worthy yet tasteful title suggestions tailored to the platform and format.',
    },
    description: {
      type: Type.STRING,
      description: 'A polished, editorial-quality release description ready to publish, with hook, story context, and natural call-to-action.',
    },
    hashtags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Exactly 12 relevant hashtags, each starting with # and containing no spaces.',
    },
    thumbnail: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Exactly 3 short, high-impact thumbnail text concepts (2 to 5 words each) with distinct visual angles.',
    },
    creative_note: {
      type: Type.STRING,
      description: 'Concise creative marketing direction (3 to 4 sentences) covering positioning, visual tone, pacing, and rollout strategy.',
    },
  },
  required: ['titles', 'description', 'hashtags', 'thumbnail', 'creative_note'],
};

function sanitizeString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeHashtag(tag) {
  const cleaned = sanitizeString(tag)
    .replace(/^#+/, '')
    .replace(/[^a-zA-Z0-9_]/g, '');
  return cleaned ? `#${cleaned}` : '';
}

function toHashtag(value) {
  return `#${sanitizeString(value).toLowerCase().replace(/[^a-z0-9]+/g, '')}`;
}

function buildOfflineReleaseKit({ concept, format, genre, mood, platform }) {
  const words = concept.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu) || [];
  const subject = words.slice(0, 8).join(' ') || 'the creative process';
  const moodWord = mood.toLowerCase();
  const formatWord = format.toLowerCase();
  const genreWord = genre.toLowerCase();
  const platformWord = platform.toLowerCase().replace(/\s+/g, '');
  const titles = [
    `${subject}: a ${moodWord} ${formatWord}`,
    `Inside ${subject}`,
    `The making of ${subject}`,
    `${genre} notes: ${subject}`,
    `${subject} | ${platform}`,
  ].map((title) => title.length > 74 ? `${title.slice(0, 71).trimEnd()}…` : title);

  const topicTags = words
    .filter((word) => word.length > 3 && !/^(with|from|that|this|into|while|about|their|they|then|shot|using|through)$/i.test(word))
    .slice(0, 8)
    .map(toHashtag);
  const hashtags = [...new Set([
    toHashtag(genre), toHashtag(format), toHashtag(mood), toHashtag(platformWord),
    ...topicTags, '#creativeprocess', '#independentcreative', '#newrelease', '#studioflow',
  ])].slice(0, 12);
  while (hashtags.length < 12) hashtags.push(`#release${hashtags.length + 1}`);

  return {
    titles,
    description: `${subject}—a ${moodWord} ${formatWord} shaped around ${genreWord}.\n\n${concept}\n\nMade for ${platform}, this release invites a closer listen or look. Follow, subscribe, or share the detail that stays with you.\n\nListen / Watch: [add your link]`,
    hashtags,
    thumbnail: ['Made By Hand', 'Inside The Process', 'One Brief, One Vision'],
    creative_note: `Open on a clear, tactile detail from the brief and keep the first five seconds focused. Use a restrained visual palette and let the ${moodWord} tone guide the pacing. Keep the edit grounded in the stated concept, then publish a short teaser before the full ${formatWord} on ${platform}. This offline template uses only the supplied brief; review the wording before publishing.`,
  };
}

export function validateGenerateInput(body) {
  if (!body || typeof body !== 'object') {
    throw new ServiceError('Invalid JSON request body.', 400, 'INVALID_BODY');
  }

  const concept = sanitizeString(body.concept);
  const format = sanitizeString(body.format);
  const genre = sanitizeString(body.genre);
  const mood = sanitizeString(body.mood);
  const platform = sanitizeString(body.platform);

  const fieldErrors = {};

  if (!concept) {
    fieldErrors.concept = 'Please describe your creative concept before generating.';
  } else if (concept.length < 12) {
    fieldErrors.concept = 'Please share a bit more detail (at least 12 characters).';
  } else if (concept.length > 2000) {
    fieldErrors.concept = 'Concept must be 2,000 characters or fewer.';
  }

  if (!ALLOWED_FORMATS.includes(format)) {
    fieldErrors.format = `Format must be one of: ${ALLOWED_FORMATS.join(', ')}.`;
  }
  if (!ALLOWED_GENRES.includes(genre)) {
    fieldErrors.genre = `Genre must be one of: ${ALLOWED_GENRES.join(', ')}.`;
  }
  if (!ALLOWED_MOODS.includes(mood)) {
    fieldErrors.mood = `Mood must be one of: ${ALLOWED_MOODS.join(', ')}.`;
  }
  if (!ALLOWED_PLATFORMS.includes(platform)) {
    fieldErrors.platform = `Platform must be one of: ${ALLOWED_PLATFORMS.join(', ')}.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstMessage = Object.values(fieldErrors)[0];
    throw new ServiceError(firstMessage, 400, 'VALIDATION_ERROR', fieldErrors);
  }

  return { concept, format, genre, mood, platform };
}

function buildPrompt({ concept, format, genre, mood, platform }) {
  return `You are the lead creative director and release strategist at STUDIOFLOW AI, a boutique marketing studio serving independent musicians, filmmakers, and creative production houses.

Your task is to craft an authentic, high-taste release marketing kit. Write with editorial confidence—avoid cliché clickbait, hype-bro phrasing, excessive emojis, or generic AI filler.

Release brief:
- Creative concept: ${concept}
- Content format: ${format}
- Genre: ${genre}
- Mood: ${mood}
- Target platform: ${platform}

Deliver strictly valid JSON matching the schema with:
1. "titles": Exactly 5 distinct title suggestions tailored for ${platform} (varying between evocative/editorial, curiosity-driven, and search-friendly angles; keep concise under ~75 characters when possible).
2. "description": A professional, ready-to-publish ${platform} description featuring:
   - A compelling 1-2 line opening hook
   - A concise paragraph translating the concept, sonic/visual world, and emotional core
   - A subtle credits/links placeholder line (only where helpful, e.g., "Listen / Watch:")
   - A grounded, non-pushy call-to-action tailored to ${platform}
   Use clean line breaks (\\n\\n) for readability.
3. "hashtags": Exactly 12 relevant, specific hashtags mixing genre, format, mood, and niche discovery tags. Each must start with # and contain no spaces.
4. "thumbnail": Exactly 3 punchy thumbnail text overlays (2–5 words each, distinct creative angle per concept, written cleanly without surrounding quotes).
5. "creative_note": 3 to 4 sharp sentences of creative marketing direction covering visual palette/framing, audience hook, pacing for the first 5 seconds, and a smart release-week rollout cue.`;
}

function extractJsonText(rawText) {
  const trimmed = sanitizeString(rawText);
  if (!trimmed) {
    throw new ServiceError(
      'Gemini returned an empty response. Please try generating again.',
      502,
      'EMPTY_AI_RESPONSE'
    );
  }

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch && fenceMatch[1]) {
    return fenceMatch[1].trim();
  }

  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
}

export function parseAndNormalizeResult(rawText) {
  const jsonText = extractJsonText(rawText);

  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new ServiceError(
      'The AI returned a malformed response that could not be parsed. Please try again.',
      502,
      'MALFORMED_AI_RESPONSE'
    );
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new ServiceError(
      'The AI response did not match the expected release kit structure.',
      502,
      'MALFORMED_AI_RESPONSE'
    );
  }

  const titles = Array.isArray(parsed.titles)
    ? [...new Set(parsed.titles.map(sanitizeString).filter(Boolean))].slice(0, 5)
    : [];

  const description = sanitizeString(parsed.description);

  const hashtags = Array.isArray(parsed.hashtags)
    ? [...new Set(parsed.hashtags.map(normalizeHashtag).filter(Boolean))].slice(0, 12)
    : [];

  const thumbnail = Array.isArray(parsed.thumbnail)
    ? [...new Set(parsed.thumbnail.map((t) => sanitizeString(t).replace(/^["']|["']$/g, '')).filter(Boolean))].slice(0, 3)
    : [];

  const creative_note = sanitizeString(parsed.creative_note);

  if (
    titles.length < 3 ||
    !description ||
    hashtags.length < 5 ||
    thumbnail.length < 2 ||
    !creative_note
  ) {
    throw new ServiceError(
      'The AI returned an incomplete release kit. Please regenerate to get the full set.',
      502,
      'INCOMPLETE_AI_RESPONSE'
    );
  }

  return {
    titles,
    description,
    hashtags,
    thumbnail,
    creative_note,
  };
}

function mapGeminiError(error) {
  if (error instanceof ServiceError) return error;

  const status = error?.status || error?.statusCode || 0;
  const message = String(error?.message || '').toLowerCase();

  if (error?.name === 'AbortError' || message.includes('timeout') || message.includes('timed out')) {
    return new ServiceError(
      'The request to Gemini timed out. Please try again in a moment.',
      504,
      'AI_TIMEOUT'
    );
  }

  if (status === 401 || status === 403 || message.includes('api key') || message.includes('api_key_invalid') || message.includes('permission')) {
    return new ServiceError(
      'Gemini API authentication failed. Verify that GEMINI_API_KEY in your environment is valid and has access to the Gemini API.',
      401,
      'AI_AUTH_ERROR'
    );
  }

  if (status === 429 || message.includes('quota') || message.includes('rate limit') || message.includes('resource_exhausted')) {
    return new ServiceError(
      'Gemini API rate limit or quota reached. Please wait briefly and try again.',
      429,
      'AI_RATE_LIMIT'
    );
  }

  if (status === 404 || message.includes('model not found') || message.includes('not found for api version')) {
    return new ServiceError(
      'The configured Gemini Flash model is currently unavailable for this API key.',
      502,
      'AI_MODEL_UNAVAILABLE'
    );
  }

  if (status === 503 || status === 500 || message.includes('overloaded') || message.includes('unavailable')) {
    return new ServiceError(
      'Gemini is temporarily unavailable. Please try again shortly.',
      503,
      'AI_UNAVAILABLE'
    );
  }

  if (message.includes('fetch failed') || message.includes('enotfound') || message.includes('network')) {
    return new ServiceError(
      'Could not reach the Gemini API. Check your server network connection and try again.',
      502,
      'AI_NETWORK_ERROR'
    );
  }

  return new ServiceError(
    'Failed to generate your release kit. Please try again.',
    500,
    'AI_GENERATION_FAILED'
  );
}

function getModelCandidates() {
  const configured = sanitizeString(process.env.GEMINI_MODEL);
  if (configured) return [configured];
  return ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest'];
}

async function generateWithGemini(apiKey, prompt) {
  const candidates = getModelCandidates();
  let lastError = null;

  for (const model of candidates) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
            temperature: 0.85,
          },
        }),
        signal: controller.signal,
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        const error = new Error(payload?.error?.message || `Gemini returned HTTP ${response.status}.`);
        error.status = response.status;
        throw error;
      }
      const rawText = payload?.candidates?.[0]?.content?.parts?.map((part) => part?.text || '').join('') || '';
      return { kit: parseAndNormalizeResult(rawText), model: `gemini/${model}` };
    } catch (error) {
      lastError = error;
      console.warn('[AI provider] Gemini attempt failed', {
        status: error?.status || error?.statusCode || null,
        code: error?.code || null,
        message: String(error?.message || 'Unknown Gemini error').slice(0, 300),
      });
      const status = error?.status || error?.statusCode || 0;
      const message = String(error?.message || '').toLowerCase();
      const isModelUnavailable = status === 404 || status === 500 || status === 503
        || message.includes('is not found for api version')
        || message.includes('not supported for generatecontent')
        || message.includes('high demand')
        || message.includes('overloaded');
      if (isModelUnavailable && model !== candidates[candidates.length - 1]) {
        console.warn(`[AI provider] Trying next Gemini model after ${model} was unavailable.`);
        continue;
      }
      throw mapGeminiError(error);
    } finally {
      clearTimeout(timeout);
    }
  }
  throw mapGeminiError(lastError);
}

async function generateWithOpenRouter(apiKey, prompt) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost',
        'X-Title': 'STUDIOFLOW AI',
      },
      body: JSON.stringify({
        // The free router only selects free endpoints; never configure paid fallbacks here.
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        temperature: 0.85,
      }),
      signal: controller.signal,
    });
    const contentType = response.headers.get('content-type') || 'unknown';
    const responseText = await response.text();
    let payload = null;
    try { payload = JSON.parse(responseText); } catch { /* The error below reports only response metadata. */ }
    if (!response.ok) {
      const error = new Error(payload?.error?.message || `OpenRouter returned HTTP ${response.status}.`);
      error.status = response.status;
      throw error;
    }
    if (!payload || typeof payload !== 'object') {
      throw new Error(`OpenRouter returned non-JSON HTTP ${response.status} (${contentType}, ${responseText.length} characters).`);
    }
    if (payload.error) {
      throw new Error(`OpenRouter error: ${payload.error.message || 'provider returned an error object'}`);
    }
    const choice = payload?.choices?.[0];
    const content = choice?.message?.content;
    const rawText = typeof content === 'string'
      ? content
      : Array.isArray(content)
        ? content.map((part) => typeof part?.text === 'string' ? part.text : '').join('')
        : content && typeof content === 'object'
          ? JSON.stringify(content)
          : '';
    if (!rawText.trim()) {
      const shape = {
        model: payload?.model || null,
        finishReason: choice?.finish_reason || null,
        messageFields: choice?.message ? Object.keys(choice.message) : [],
        responseFields: payload && typeof payload === 'object' ? Object.keys(payload) : [],
      };
      console.warn('[AI fallback] OpenRouter returned no text content', shape);
      throw new Error(`OpenRouter returned no text content (model ${shape.model || 'unknown'}, finish reason ${shape.finishReason || 'unknown'}, response fields: ${shape.responseFields.join(', ') || 'none'}).`);
    }
    return { kit: parseAndNormalizeResult(rawText), model: `openrouter/${payload?.model || 'free'}` };
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new ServiceError('The free AI fallback timed out. Please retry in a moment.', 504, 'AI_TIMEOUT');
    }
    const status = error?.status || 0;
    if (status === 401 || status === 403) {
      throw new ServiceError('OpenRouter rejected its API key. Check OPENROUTER_API_KEY in your .env file.', 401, 'AI_AUTH_ERROR');
    }
    if (status === 429) {
      throw new ServiceError('The free AI fallback is rate limited. Try again later.', 429, 'AI_RATE_LIMIT');
    }
    if (status === 402) {
      throw new ServiceError('OpenRouter rejected the request because of an account credit requirement. The app is pinned to free-model routing; check the key and account status.', 402, 'AI_CREDIT_REQUIRED');
    }
    if (status === 404) {
      throw new ServiceError('OpenRouter has no free model endpoint available for this request right now.', 503, 'AI_FREE_MODEL_UNAVAILABLE');
    }
    if (status === 400) {
      throw new ServiceError(`OpenRouter rejected the request format: ${error.message}`, 502, 'AI_BAD_REQUEST');
    }
    if (status >= 500) {
      throw new ServiceError(`OpenRouter is temporarily unavailable (HTTP ${status}).`, 503, 'AI_UNAVAILABLE');
    }
    if (error instanceof ServiceError) throw error;
    throw new ServiceError(`Could not reach the free AI fallback: ${error?.message || 'network request failed'}`, 502, 'AI_NETWORK_ERROR');
  } finally {
    clearTimeout(timeout);
  }
}

export async function generateReleaseKit(input) {
  const validated = validateGenerateInput(input);
  const apiKey = sanitizeString(process.env.GEMINI_API_KEY);
  const openRouterKey = sanitizeString(process.env.OPENROUTER_API_KEY);
  const hasGeminiKey = Boolean(apiKey && apiKey !== 'your_gemini_api_key_here');
  const hasOpenRouterKey = Boolean(openRouterKey && openRouterKey !== 'your_openrouter_api_key_here');

  const prompt = buildPrompt(validated);
  const providers = [
    ...(hasGeminiKey ? [{ name: 'Gemini', run: () => generateWithGemini(apiKey, prompt) }] : []),
    ...(hasOpenRouterKey ? [{ name: 'OpenRouter free', run: () => generateWithOpenRouter(openRouterKey, prompt) }] : []),
  ];
  const failures = [];
  for (const provider of providers) {
    try {
      return await provider.run();
    } catch (error) {
      failures.push(`${provider.name}: ${error?.message || 'unknown error'}`);
      console.warn(`[AI fallback] ${provider.name} failed: ${error?.code || error?.message || 'unknown error'}`);
    }
  }

  console.warn('[AI fallback] Cloud providers unavailable; returning a clearly labeled offline template kit.');
  return { kit: buildOfflineReleaseKit(validated), model: 'local/offline-template' };
}

export function isApiKeyConfigured() {
  const key = sanitizeString(process.env.GEMINI_API_KEY);
  const openRouterKey = sanitizeString(process.env.OPENROUTER_API_KEY);
  return Boolean(
    (key && key !== 'your_gemini_api_key_here') ||
    (openRouterKey && openRouterKey !== 'your_openrouter_api_key_here')
  );
}

export function getConfiguredProviders() {
  const gemini = sanitizeString(process.env.GEMINI_API_KEY);
  const openRouter = sanitizeString(process.env.OPENROUTER_API_KEY);
  return {
    gemini: Boolean(gemini && gemini !== 'your_gemini_api_key_here'),
    openrouterFree: Boolean(openRouter && openRouter !== 'your_openrouter_api_key_here'),
  };
}
