const OpenAI = require('openai');

let client;

const getClient = () => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error(
      'OPENAI_API_KEY no está configurado. Añádelo a tu fichero .env.'
    );
  }

  if (!client) {
    client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  return client;
};

const DEFAULT_MODEL = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

const optimizeProductCopy = async ({ title, description }) => {
  const openai = getClient();

  const systemPrompt =
    'Eres un copywriter senior experto en ecommerce y marketing de respuesta directa. ' +
    'Tu tarea es optimizar títulos y descripciones de productos para aumentar el CTR y la conversión. ' +
    'Siempre debes devolver texto en español neutro, claro y persuasivo. ' +
    'Responde ÚNICAMENTE en JSON con las claves: optimizedTitle, optimizedDescription.';

  const userPrompt = `
Producto original:
- Título: ${title}
- Descripción: ${description}

Objetivo:
- Reescribe el título y la descripción para:
  - Ser mucho más persuasivos.
  - Incluir beneficios claros.
  - Corregir errores de idioma.
  - Mantener un tono profesional pero cercano.
  - Estar totalmente en español.
  - Ser aptos para usar en una landing de alta conversión.
`;

  const response = await openai.chat.completions.create({
    model: DEFAULT_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.7,
  });

  const content = response.choices[0]?.message?.content ?? '';

  try {
    const parsed = JSON.parse(content);
    if (!parsed.optimizedTitle || !parsed.optimizedDescription) {
      throw new Error('Respuesta JSON incompleta de OpenAI');
    }
    return parsed;
  } catch (error) {
    console.error('[AI] Error parseando respuesta de OpenAI', error);
    return {
      optimizedTitle: `✨ ${title}`.trim(),
      optimizedDescription:
        `${description}\n\n(Nota: no se pudo parsear el JSON de la respuesta de IA, se devuelve copia aproximada.)`,
    };
  }
};

module.exports = {
  optimizeProductCopy,
};

