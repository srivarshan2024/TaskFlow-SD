import { Router } from 'express';
import { getDashboard } from '../controllers/taskController';

const router = Router();

router.get('/', getDashboard);

export default router;
