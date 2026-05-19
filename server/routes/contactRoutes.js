import express from 'express';
import { createContactInquiry } from '../controllers/contactController.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// POST /api/contact
router.post('/', contactLimiter, createContactInquiry);

export default router;
