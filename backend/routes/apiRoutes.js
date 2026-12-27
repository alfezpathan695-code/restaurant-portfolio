import { Router } from 'express';
import { menu } from '../data/menu.js';
import { createSubmissionController } from '../controllers/submissionController.js';

export function createApiRoutes(model) {
  const router = Router();
  const controller = createSubmissionController(model);
  router.get('/menu', (req, res) => res.json(menu));
  router.post('/reservations', controller.reservation);
  router.post('/messages', controller.message);
  return router;
}
