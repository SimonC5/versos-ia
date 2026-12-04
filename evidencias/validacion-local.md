# Registro de validación local

Este registro conserva resultados de texto. No sustituye las capturas de pantalla requeridas.

## Pruebas

`npm test`: 4 pruebas aprobadas, 0 fallidas. Incluye argumentos faltantes, argumentos vacíos, sentimientos duplicados sin distinguir mayúsculas e identificador estable.

## Errores de entrada

`node src/index.js`

```text
Error: Debes indicar la situación, el mundo y 3 sentimientos.
```

`node src/index.js "Una tormenta" "Aerópolis" nostalgia miedo NOSTALGIA`

```text
Error: Los 3 sentimientos deben ser distintos.
```

`node src/index.js "   " "Aerópolis" nostalgia miedo esperanza`

```text
Error: Ningún argumento puede estar vacío ni contener solo espacios.
```

## Publicación en seco

`npm publish --dry-run` en el repositorio incluyó 9 archivos y no incluyó `.env`.

`evidencias/comprobar-publicacion.ps1` repitió la prueba en una carpeta temporal con una clave ficticia: con `.gitignore`, el paquete incluyó 8 archivos y omitió `.env`; sin `.gitignore`, incluyó el `.env` ficticio de 35 bytes. Ambos comandos fueron `npm publish --dry-run`; no se publicó ningún paquete.

## Ejecuciones con proveedores

- `Veloria`, id `c2a9f3fd`: NVIDIA generó y guardó el verso con `nvidia/nemotron-3.5-lightning-30b-a3b`; Groq respondió 401 al solicitar el audio.
- `Mirage Sea`, id `d529dc49`: NVIDIA generó y guardó el verso con `nvidia/nemotron-3.5-lightning-30b-a3b`; Groq respondió 401 al solicitar el audio.
- La primera prueba con el antiguo `openai/gpt-oss-20b` respondió 404. La configuración local se actualizó al Nemotron Lightning; el timeout de texto subió de 30 a 90 segundos tras una primera expiración.

## Pendiente

Los JSON y versos de los dos mundos existen, pero no se generaron WAV porque `VOZ_API_KEY` no es válida para el endpoint Groq configurado. Para terminar el flujo con Groq, configura una clave Groq válida en `.env`. Para usar NVIDIA Magpie TTS hace falta adaptar la integración al endpoint de voz que muestre NVIDIA para la cuenta; la documentación pública de NIM consultada describe una interfaz local/self-hosted, no el endpoint Groq actual. Aún faltan las capturas auténticas de consola, archivos, audios y duración. No se han creado artefactos simulados.