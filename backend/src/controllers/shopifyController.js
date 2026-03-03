const { exportProductToShopify } = require('../services/shopifyService');

const exportProduct = async (req, res) => {
  try {
    const { productId } = req.body || {};

    if (!productId) {
      return res.status(400).json({
        message: 'productId es obligatorio',
      });
    }

    const result = await exportProductToShopify({ productId });

    return res.status(201).json({
      message: 'Producto exportado a Shopify correctamente',
      productId,
      shopify: result.shopifyResponse,
    });
  } catch (error) {
    console.error('[Shopify] Error en exportProduct', error);
    const status = error.status && Number.isInteger(error.status) ? error.status : 500;
    return res.status(status).json({
      message: 'Error exportando producto a Shopify',
      error: error.message,
    });
  }
};

module.exports = {
  exportProduct,
};

