const { optimizeProductCopy } = require('../services/aiService');

const optimizeProduct = async (req, res) => {
  try {
    const { title, description } = req.body || {};

    if (!title || !description) {
      return res.status(400).json({
        message: 'title y description son obligatorios',
      });
    }

    const result = await optimizeProductCopy({ title, description });

    return res.status(200).json({
      input: { title, description },
      output: {
        optimizedTitle: result.optimizedTitle,
        optimizedDescription: result.optimizedDescription,
      },
    });
  } catch (error) {
    console.error('[AI] Error en optimizeProduct', error);
    return res.status(500).json({
      message: 'Error optimizando el producto con IA',
      error: error.message,
    });
  }
};

module.exports = {
  optimizeProduct,
};

