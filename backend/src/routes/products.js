const express = require('express');

const { importProduct } = require('../controllers/productImportController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/import-product
router.post('/import-product', authMiddleware, importProduct);

module.exports = router;

