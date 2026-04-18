import express from 'express';
import {createPost,getPosts,getPostById,updatePost,deletePost} from '../controllers/postControllers.js'
import protect from '../middleware/authMiddleware.js';
const router = express.Router();
router.post('/', protect, createPost); // protected
router.get('/', getPosts); // public
router.get('/:id', getPostById); // public
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);
export default router;