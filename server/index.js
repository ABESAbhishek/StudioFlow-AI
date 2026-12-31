import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import generateRouter from './routes/generate.js';
import { getConfiguredProviders, isApiKeyConfigured } from './lib/geminiService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Handle malformed JSON request bodies gracefully
app.use((err, _req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'Malformed JSON in request body.',
      code: 'INVALID_JSON',
    });
  }
  return next(err);
});

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'studioflow-ai-api',
    aiConfigured: isApiKeyConfigured(),
    providers: getConfiguredProviders(),
  });
});

app.use('/api', generateRouter);

app.use('/api/{*splat}', (_req, res) => {
  res.status(404).json({
    error: 'API route not found.',
    code: 'NOT_FOUND',
  });
});

// Serve built frontend when dist/ exists
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`STUDIOFLOW AI server running on http://localhost:${PORT}`);
  if (!isApiKeyConfigured()) {
    console.warn('Warning: GEMINI_API_KEY is not set. Add it to .env to enable AI generation.');
  }
});
