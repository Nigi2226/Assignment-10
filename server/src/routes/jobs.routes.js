import { Router } from 'express';
import {
  acceptJob,
  createJob,
  deleteJob,
  getJobById,
  listJobs,
  listLatestJobs,
  listMyJobs,
  updateJob,
} from '../controllers/jobs.controller.js';
import { authenticate } from '../middlewares/auth.js';

const router = Router();

router.get('/', listJobs);
router.get('/latest', listLatestJobs);
router.get('/mine', authenticate, listMyJobs);
router.get('/:jobId', authenticate, getJobById);
router.post('/', authenticate, createJob);
router.put('/:jobId', authenticate, updateJob);
router.delete('/:jobId', authenticate, deleteJob);
router.post('/:jobId/accept', authenticate, acceptJob);

export default router;


