import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// Load provider credentials for the server-only local API middleware.
import dotenv from 'dotenv';
import { generateReleaseKit, getConfiguredProviders, isApiKeyConfigured, ServiceError } from './server/lib/geminiService.js';

function localApiPlugin() {
  return {
    name: 'studioflow-local-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = new URL(req.url || '/', 'http://localhost').pathname;
        // Refresh server-only keys so .env edits take effect without a process restart.
        dotenv.config({ override: true });
        if (pathname === '/api/health' && req.method === 'GET') {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ status: 'ok', service: 'studioflow-ai-api', aiConfigured: isApiKeyConfigured(), providers: getConfiguredProviders() }));
          return;
        }
        if (pathname !== '/api/generate') return next();
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Allow', 'POST');
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed.', code: 'METHOD_NOT_ALLOWED' }));
          return;
        }

        try {
          const chunks = [];
          let size = 0;
          for await (const chunk of req) {
            size += chunk.length;
            if (size > 1024 * 1024) {
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Request body is too large.', code: 'BODY_TOO_LARGE' }));
              return;
            }
            chunks.push(chunk);
          }
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          const { kit, model } = await generateReleaseKit(body);
          res.statusCode = 200;
          res.setHeader('X-Studioflow-Model', model);
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(kit));
        } catch (error) {
          const known = error instanceof ServiceError;
          const malformed = error instanceof SyntaxError;
          res.statusCode = known ? error.statusCode : malformed ? 400 : 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            error: known ? error.message : malformed ? 'Malformed JSON in request body.' : 'An unexpected server error occurred while generating your release kit.',
            code: known ? error.code : malformed ? 'INVALID_JSON' : 'INTERNAL_ERROR',
            ...(known && error.details ? { fieldErrors: error.details } : {}),
          }));
          if (!known && !malformed) server.config.logger.error('[local api] Unexpected error', error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [localApiPlugin(), react(), tailwindcss()],
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 950,
    rollupOptions: {
      output: {
        manualChunks: {
          'motion-vendor': ['framer-motion', 'lucide-react'],
          'three-core': ['three'],
          'r3f-vendor': ['@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
