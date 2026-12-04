// paso 2: consultar al modelo de lenguaje
async function escribirVerso(mundo) {
  const apiKey = process.env.TEXTO_API_KEY;
  const url = process.env.TEXTO_URL;
  const modelo = process.env.TEXTO_MODELO;
  const idioma = process.env.VERSO_IDIOMA || 'español';

  if (!url || !modelo) {
    throw new Error('Falta configurar TEXTO_URL o TEXTO_MODELO en el archivo .env.');
  }
  if (url.includes('groq.com') && !apiKey) {
    throw new Error('Falta TEXTO_API_KEY en el archivo .env.');
  }
  if (url.includes('nvidia.com') && !apiKey) {
    throw new Error('Falta TEXTO_API_KEY en el archivo .env.');
  }

  const cabeceras = { 'Content-Type': 'application/json' };
  if (apiKey) {
    cabeceras.Authorization = `Bearer ${apiKey}`;
  }

  const sistema = `Eres un poeta de mundos imaginarios. Escribe un solo verso literario de 2 a 4 líneas en ${idioma}. Debe tener como máximo 180 caracteres contando espacios y saltos de línea. Evoca la situación y el mundo con imágenes y metáforas, y expresa estos 3 sentimientos de forma sugerida: ${mundo.sentimientos.join(', ')}. No uses título, markdown, comillas, corchetes, emojis ni notas aclaratorias.`;

  const respuesta = await fetch(url, {
    method: 'POST',
    headers: cabeceras,
    body: JSON.stringify({
      model: modelo,
      messages: [
        { role: 'system', content: sistema },
        { role: 'user', content: JSON.stringify(mundo) }
      ]
    }),
    signal: AbortSignal.timeout(30000)
  });

  if (!respuesta.ok) {
    const error = new Error('Error HTTP');
    error.status = respuesta.status;
    throw error;
  }

  const datos = await respuesta.json();
  let verso = datos.choices && datos.choices[0] && datos.choices[0].message
    ? datos.choices[0].message.content
    : '';

  if (!verso || typeof verso !== 'string' || verso.trim() === '') {
    throw new Error('El modelo no devolvió un verso.');
  }

  verso = verso.trim();
  if (verso.length > 200) {
    const ultimoSalto = verso.lastIndexOf('\n', 200);
    if (ultimoSalto !== -1) {
      verso = verso.slice(0, ultimoSalto).trim();
    } else {
      verso = verso.slice(0, 200);
    }
    console.log('Aviso: el verso superó 200 caracteres y fue recortado.');
  }

  return verso;
}

module.exports = { escribirVerso };
