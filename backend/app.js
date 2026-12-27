import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSubmissionModel } from './models/submissionModel.js';
import { createApiRoutes } from './routes/apiRoutes.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export function createApp(dataDir = path.join(root, 'backend', 'data')) {
  const app = express();
  app.use(express.json({ limit: '16kb' }));
  app.use('/api', createApiRoutes(createSubmissionModel(dataDir)));
  app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found.' }));
  app.use(express.static(path.join(root, 'frontend', 'dist')));
  app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Invalid JSON body.' });
    }
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Request body is too large.' });
    }
    console.error('Server error:', error);
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  });
  return app;
}
