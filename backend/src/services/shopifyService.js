const Product = require('../models/Product');

const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const SHOPIFY_ADMIN_ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
const SHOPIFY_API_VERSION = process.env.SHOPIFY_API_VERSION || '2024-10';

if (!SHOPIFY_STORE_DOMAIN) {
  console.warn(
    '[Shopify] Falta SHOPIFY_STORE_DOMAIN en variables de entorno. La exportación a Shopify fallará hasta configurarlo.'
  );
}

if (!SHOPIFY_ADMIN_ACCESS_TOKEN) {
  console.warn(
    '[Shopify] Falta SHOPIFY_ADMIN_ACCESS_TOKEN en variables de entorno. La exportación a Shopify fallará hasta configurarlo.'
  );
}

const buildShopifyProductPayload = (product) => {
  const bodyHtml =
    product.description ||
    `Producto importado desde PagePilot: ${product.title}`;

  const payload = {
    product: {
      title: product.title,
      body_html: bodyHtml,
      status: 'draft',
      tags: ['pagepilot'],
      variants: [
        {
          price:
            typeof product.price === 'number'
              ? product.price.toFixed(2)
              : '0.00',
        },
      ],
    },
  };

  if (product.imageUrl) {
    payload.product.images = [
      {
        src: product.imageUrl,
      },
    ];
  }

  return payload;
};

const exportProductToShopify = async ({ productId }) => {
  if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_ADMIN_ACCESS_TOKEN) {
    throw new Error(
      'Credenciales de Shopify no configuradas. Revisa SHOPIFY_STORE_DOMAIN y SHOPIFY_ADMIN_ACCESS_TOKEN.'
    );
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Producto no encontrado en la base de datos');
  }

  const url = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/products.json`;

  const payload = buildShopifyProductPayload(product);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data?.errors ||
      data?.error ||
      `Error HTTP ${response.status} exportando producto a Shopify`;
    const error = new Error(
      typeof message === 'string' ? message : JSON.stringify(message)
    );
    error.status = response.status;
    throw error;
  }

  return {
    localProduct: product,
    shopifyResponse: data,
  };
};

module.exports = {
  exportProductToShopify,
};

