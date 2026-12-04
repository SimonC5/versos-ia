const test = require('node:test');
const assert = require('node:assert/strict');
const { crearMundo } = require('../src/mundo');

test('rechaza argumentos faltantes', () => {
  assert.throws(
    () => crearMundo([]),
    { message: 'Debes indicar la situación, el mundo y 3 sentimientos.' }
  );
});

test('rechaza argumentos vacíos', () => {
  assert.throws(
    () => crearMundo(['  ', 'Aerópolis', 'nostalgia', 'miedo', 'esperanza']),
    { message: 'Ningún argumento puede estar vacío ni contener solo espacios.' }
  );
});

test('rechaza sentimientos duplicados sin distinguir mayúsculas', () => {
  assert.throws(
    () => crearMundo(['tormenta', 'Aerópolis', 'nostalgia', 'miedo', 'NOSTALGIA']),
    { message: 'Los 3 sentimientos deben ser distintos.' }
  );
});

test('mantiene el identificador para los mismos datos', () => {
  const argumentos = ['tormenta', 'Aerópolis', 'nostalgia', 'miedo', 'esperanza'];
  const primerMundo = crearMundo(argumentos);
  const segundoMundo = crearMundo(argumentos);

  assert.equal(primerMundo.id, segundoMundo.id);
});