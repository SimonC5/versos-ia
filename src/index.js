// paso 1 a 3: orquestar validación, verso y audio
const fs = require('fs');
const path = require('path');

const { crearMundo, guardarMundo, leerMundo } = require('./mundo');
const { escribirVerso } = require('./verso');
const { generarVoz } = require('./voz');

const carpetaVersos = path.join(__dirname, '..', 'versos');
const carpetaAudios = path.join(__dirname, '..', 'audios');

function mostrarEjemplo() {
  console.log('Ejemplo: npm start -- "Una tormenta amenaza la ciudad flotante" "Aerópolis" nostalgia miedo esperanza');
}

function mostrarErrorServicio(error) {
  if (error.status === 401 || error.status === 403) {
    return 'La API key no es válida. Revisa tu archivo .env.';
  }
  if (error.status === 402 || error.status === 429) {
    return 'Superaste el límite gratuito. Espera un momento (revisa el encabezado retry-after si existe).';
  }
  if (error.status === 404 || error.status === 410) {
    return 'El modelo o la URL no existen. Revisa tu configuración.';
  }
  if (error.status === 400) {
    return 'El servicio rechazó la petición. Revisa el modelo, la voz o que el verso no supere los 200 caracteres.';
  }
  if (error instanceof TypeError) {
    return 'No se pudo conectar. Revisa tu internet o la URL.';
  }
  if (error.name === 'TimeoutError') {
    return 'Se acabó el tiempo de espera. Intenta nuevamente.';
  }
  return null;
}

async function main() {
  try {
    process.loadEnvFile(path.join(__dirname, '..', '.env'));
  } catch (error) {
    // El archivo puede crearse desde .env.example.
  }

  let mundo;
  try {
    mundo = crearMundo(process.argv.slice(2));
  } catch (error) {
    console.log(`Error: ${error.message}`);
    mostrarEjemplo();
    process.exitCode = 1;
    return;
  }

  try {
    const rutaJson = guardarMundo(mundo);
    console.log(`Paso 1: mundo guardado en data/mundo_${mundo.id}.json`);

    const mundoGuardado = leerMundo(rutaJson);
    fs.mkdirSync(carpetaVersos, { recursive: true });
    const rutaVerso = path.join(carpetaVersos, `mundo_${mundoGuardado.id}.txt`);
    let verso;

    if (fs.existsSync(rutaVerso)) {
      verso = fs.readFileSync(rutaVerso, 'utf-8');
      console.log(`Paso 2: el verso ya existía, no se llamó al modelo de texto.`);
    } else {
      verso = await escribirVerso(mundoGuardado);
      fs.writeFileSync(rutaVerso, verso);
      console.log(`Paso 2: verso guardado en versos/mundo_${mundoGuardado.id}.txt`);
    }

    fs.mkdirSync(carpetaAudios, { recursive: true });
    const rutaAudio = path.join(carpetaAudios, `mundo_${mundoGuardado.id}.wav`);
    if (fs.existsSync(rutaAudio)) {
      console.log(`Paso 3: el audio ya existía, no se llamó al modelo de voz.`);
    } else {
      const bytes = await generarVoz(verso);
      fs.writeFileSync(rutaAudio, bytes);
      console.log(`Paso 3: audio guardado en audios/mundo_${mundoGuardado.id}.wav`);
    }

    console.log('Listo. Escucha la carpeta audios/');
  } catch (error) {
    const mensajeServicio = mostrarErrorServicio(error);
    console.log(mensajeServicio || error.message);
    process.exitCode = 1;
  }
}

main();
