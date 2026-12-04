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

# Parte 7: prompt final

Actúa como asistente de programación y completa el proyecto `versos-ia` respetando el nivel y las restricciones del contexto. Antes de proponer cambios, revisa el código existente y conserva su estructura y estilo.

## Resultado esperado

Construye una aplicación de consola Node.js que reciba exactamente cinco argumentos: una situación, la descripción de un mundo y tres sentimientos. Valida que ninguno esté vacío y que los sentimientos no se repitan ignorando mayúsculas y minúsculas. Muestra errores comprensibles y un ejemplo de uso cuando los argumentos sean inválidos.

Calcula un identificador estable usando la situación, el mundo y los sentimientos, sin incluir la fecha. Guarda el objeto del mundo como `data/mundo_<id>.json`, con los datos recibidos, el identificador y una fecha de creación; después vuelve a leer ese JSON antes de continuar.

Solicita a una API compatible con chat completions un verso breve y literario, en el idioma configurado, que evoque el mundo y los tres sentimientos. Guarda el texto en `versos/mundo_<id>.txt`. El verso debe ser texto plano, sin título ni explicaciones, y debe respetar el límite de longitud para la voz.

Envía el verso a una API de síntesis de voz y guarda la respuesta WAV en `audios/mundo_<id>.wav`. Acepta una respuesta binaria o audio codificado en base64 dentro de JSON; escribe los bytes como `Buffer` y comprueba que la respuesta no esté vacía y tenga cabecera RIFF.

Si el JSON, el verso o el audio ya existen, reutilízalos y no repitas la llamada correspondiente. Informa en consola qué archivos se guardaron y cuáles se reutilizaron. Usa nombres deterministas para que repetir los mismos argumentos encuentre los mismos archivos.

## Restricciones técnicas

- Usa únicamente Node.js, `process.argv`, `require`, `fs`, `path`, `object-hash`, `process.loadEnvFile`, `async`/`await`, `try`/`catch` y `fetch` nativo.
- No uses `dotenv`, `axios`, SDK, librerías de audio, `readline`, `commander` ni frameworks.
- Mantén la implementación separada en `src/index.js`, `src/mundo.js`, `src/verso.js` y `src/voz.js`.
- Lee credenciales y configuración desde `.env`; nunca escribas claves reales en el código, README, evidencias ni Git. Incluye solo valores de ejemplo en `.env.example` y excluye `.env` con `.gitignore`.
- Usa mensajes explicativos para errores de argumentos, autenticación, cuota, URL/modelo, petición inválida, conectividad y tiempo de espera.
- Numera en español los comentarios que orientan las partes principales del código; no añadas comentarios obvios.

## Comprobaciones de entrega

Incluye instrucciones de instalación y ejecución, respuestas razonadas a las preguntas de reflexión, y comandos reproducibles para comprobar errores, reutilización de archivos y `npm publish --dry-run`. Verifica con `npm test`, `git ls-files` y una inspección del contenido del paquete que `.env` no se distribuya. No presentes capturas, respuestas de API ni audios simulados como si fueran ejecuciones reales.
