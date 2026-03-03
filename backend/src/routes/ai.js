const express = require('express');

const { optimizeProduct } = require('../controllers/aiController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/ai/optimize-product
router.post('/optimize-product', authMiddleware, optimizeProduct);

module.exports = router;

