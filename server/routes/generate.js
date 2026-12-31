import { Router } from 'express';
import { generateReleaseKit, ServiceError } from '../lib/geminiService.js';

const router = Router();

router.post('/generate', async (req, res) => {
  try {
    const { kit, model } = await generateReleaseKit(req.body);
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

    console.error('[POST /api/generate] Unexpected error:', error);
    return res.status(500).json({
      error: 'An unexpected server error occurred while generating your release kit.',
      code: 'INTERNAL_ERROR',
    });
  }
});

export default router;
