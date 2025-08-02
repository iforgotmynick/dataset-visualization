import { Router } from 'express';
import { generatePoints } from '@dataset-visualization/data-generator';
import { Point2D } from '@dataset-visualization/types';

const router = Router();

router.get('/', (req, res) => {
  const count = Number(req.query.count ?? 30000);
  const seed = Number(req.query.seed ?? 42);
  const points: Point2D[] = generatePoints(count, seed);
  res.json(points);
});

export default router;
