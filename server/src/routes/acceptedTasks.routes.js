import { Router } from 'express';
import {
  listAcceptedTasks,
  removeAcceptedTask,
} from '../controllers/acceptedTasks.controller.js';
import { authenticate } from '../middlewares/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', listAcceptedTasks);
router.delete('/:taskId', removeAcceptedTask);

export default router;


