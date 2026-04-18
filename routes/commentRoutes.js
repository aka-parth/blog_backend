import express from 'express';
import { createComment, getCommentsByPost } from '../controllers/commentControllers.js';
import protect from '../middleware/authMiddleware.js';
const router = express.Router();
router.post('/:postId', protect, createComment);
router.get('/:postId', getCommentsByPost);
export default router;