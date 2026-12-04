// paso 3: consultar al modelo de voz
async function generarVoz(verso) {
  const apiKey = process.env.VOZ_API_KEY;
  const url = process.env.VOZ_URL;

  if (!apiKey || !url) {
    throw new Error('Falta configurar VOZ_API_KEY o VOZ_URL en el archivo .env.');
  }

  const cabeceras = { Authorization: `Bearer ${apiKey}` };
  let cuerpo;
  if (url.includes('.invocation.api.nvcf.nvidia.com')) {
    cuerpo = new FormData();
    cuerpo.set('text', verso);
    cuerpo.set('language', process.env.VOZ_IDIOMA || 'en-US');
    cuerpo.set('voice', process.env.VOZ_NOMBRE || 'Magpie-Multilingual.EN-US.Aria');
    cuerpo.set('encoding', 'LINEAR_PCM');
    cuerpo.set('sample_rate_hz', '22050');
  } else if (url.includes('api.cloudflare.com')) {
    cabeceras['Content-Type'] = 'application/json';
    cuerpo = {
      text: verso,
      speaker: process.env.VOZ_NOMBRE || 'aquila',
      encoding: 'linear16',
      container: 'wav'
    };
  } else {
    cabeceras['Content-Type'] = 'application/json';
    cuerpo = {
      model: process.env.VOZ_MODELO,
      input: verso,
      voice: process.env.VOZ_NOMBRE || 'hannah',
      response_format: 'wav'
    };
  }

  const respuesta = await fetch(url, {
    method: 'POST',
    headers: cabeceras,
    body: cuerpo instanceof FormData ? cuerpo : JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(60000)
  });

  if (!respuesta.ok) {
    const error = new Error('Error HTTP');
    error.status = respuesta.status;
    throw error;
  }

  const contentType = respuesta.headers.get('content-type') || '';
  let bytes;

  if (contentType.includes('application/json')) {
    const datos = await respuesta.json();
    const resultado = datos.result || datos;
    const textoBase64 = resultado.audio || resultado.data || datos.audio;
    if (!textoBase64) {
      throw new Error('La API de voz no devolvió audio en base64.');
    }
    bytes = Buffer.from(textoBase64, 'base64');
  } else {
    bytes = Buffer.from(await respuesta.arrayBuffer());
  }

  if (bytes.length === 0) {
    throw new Error('La API de voz devolvió bytes vacíos.');
  }
  if (bytes.toString('ascii', 0, 4) !== 'RIFF') {
    throw new Error('La respuesta no contiene un archivo WAV válido.');
  }

  return bytes;
}

module.exports = { generarVoz };
