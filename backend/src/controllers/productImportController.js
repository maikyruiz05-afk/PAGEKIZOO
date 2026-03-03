const Product = require('../models/Product');

const importProduct = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res
        .status(400)
        .json({ message: 'La URL del producto es obligatoria' });
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch {
      return res.status(400).json({ message: 'URL no válida' });
    }

    const hostname = parsedUrl.hostname.replace(/^www\./, '');

    const title = `Producto de ${hostname}`;
    const price = 19.99;
    const imageUrl = `https://via.placeholder.com/600x600?text=${encodeURIComponent(
      title
    )}`;
    const description = `Producto importado de ${parsedUrl.href}. Datos simulados para desarrollo.`;

    const data = {
      url: parsedUrl.href,
      title,
      price,
      imageUrl,
      description,
    };

    if (req.user?.sub) {
      data.owner = req.user.sub;
    }

    const product = await Product.create(data);

    return res.status(201).json({
      product,
    });
  } catch (error) {
    console.error('[ImportProduct] Error importando producto', error);
    return res.status(500).json({
      message: 'Error importando producto',
      error: error.message,
    });
  }
};

module.exports = {
  importProduct,
};

