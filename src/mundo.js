// paso 1: validar y crear el mundo
const fs = require('fs');
const path = require('path');
const objectHash = require('object-hash');

const carpetaData = path.join(__dirname, '..', 'data');

function crearMundo(args) {
  if (args.length !== 5) {
    throw new Error('Debes indicar la situación, el mundo y 3 sentimientos.');
  }

  for (const argumento of args) {
    if (typeof argumento !== 'string' || argumento.trim() === '') {
      throw new Error('Ningún argumento puede estar vacío ni contener solo espacios.');
    }
  }

  const situacion = args[0].trim();
  const mundo = args[1].trim();
  const sentimientos = [args[2].trim(), args[3].trim(), args[4].trim()];
  const sentimientosMinusculas = sentimientos.map((sentimiento) => sentimiento.toLowerCase());

  if (new Set(sentimientosMinusculas).size !== 3) {
    throw new Error('Los 3 sentimientos deben ser distintos.');
  }

  const id = objectHash({ situacion, mundo, sentimientos }).slice(0, 8);
  return {
    id,
    situacion,
    mundo,
    sentimientos,
    creadoEn: new Date().toISOString()
  };
}

function guardarMundo(mundo) {
  fs.mkdirSync(carpetaData, { recursive: true });
  const ruta = path.join(carpetaData, `mundo_${mundo.id}.json`);
  fs.writeFileSync(ruta, JSON.stringify(mundo, null, 2));
  return ruta;
}

function leerMundo(ruta) {
  return JSON.parse(fs.readFileSync(ruta, 'utf-8'));
}

module.exports = { crearMundo, guardarMundo, leerMundo };
