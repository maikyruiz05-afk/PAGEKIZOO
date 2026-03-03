const express = require('express');

const { exportProduct } = require('../controllers/shopifyController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/shopify/export
router.post('/export', authMiddleware, exportProduct);

module.exports = router;

