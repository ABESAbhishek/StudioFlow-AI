import { generateReleaseKit, ServiceError } from '../server/lib/geminiService.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      error: 'Method not allowed. Use POST /api/generate.',
      code: 'METHOD_NOT_ALLOWED',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({
        error: 'Malformed JSON in request body.',
        code: 'INVALID_JSON',
      });
    }
  }

  try {
    const { kit, model } = await generateReleaseKit(body);
    res.setHeader('X-Studioflow-Model', model);
    return res.status(200).json(kit);
  } catch (error) {
    if (error instanceof ServiceError) {
      return res.status(error.statusCode).json({
        error: error.message,
        code: error.code,
        ...(error.details ? { fieldErrors: error.details } : {}),
      });
    }

    console.error('[Vercel /api/generate] Unexpected error:', error);
    return res.status(500).json({
      error: 'An unexpected server error occurred while generating your release kit.',
      code: 'INTERNAL_ERROR',
    });
  }
}
