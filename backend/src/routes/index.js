const express = require('express');
const authRoutes = require('./auth');
const productRoutes = require('./products');
const aiRoutes = require('./ai');
const shopifyRoutes = require('./shopify');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'API base PagePilot' });
});

router.use('/auth', authRoutes);
router.use('/', productRoutes);
router.use('/ai', aiRoutes);
router.use('/shopify', shopifyRoutes);

module.exports = router;

