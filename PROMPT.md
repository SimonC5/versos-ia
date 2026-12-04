# Prompt inicial

Quiero construir un programa de consola llamado "versos-ia".

CONTEXTO: solo conozco estos temas: process.argv, módulos con require, el módulo nativo fs, path, npm, el paquete object-hash, process.loadEnvFile, async/await, try/catch y fetch nativo.

OBJETIVO:
1. Recibir situación, mundo y 3 sentimientos y guardarlos en data/mundo_<id>.json.
2. Leer el JSON y pedir un verso corto a una API de texto.
3. Convertir ese verso en WAV y guardarlo en audios/mundo_<id>.wav.

RESTRICCIONES:
- Sin dotenv, axios, SDK, librerías de audio, readline, commander ni frameworks.
- Comentarios numerados en español.
- Claves únicamente en `.env`.
- Reutilizar archivos existentes.
- Dividir el código en src/index.js, src/mundo.js, src/verso.js y src/voz.js.
