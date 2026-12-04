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

## Ejecuciones reales

- `Veloria`, id `c2a9f3fd`: NVIDIA Nemotron generó el verso y Magpie TTS guardó un WAV válido de 383,020 bytes, 8.68 s, 44,100 Hz.
- `Mirage Sea`, id `d529dc49`: NVIDIA Nemotron generó el verso y Magpie TTS guardó un WAV válido de 516,140 bytes, 11.70 s, 44,100 Hz.
- Repetir el comando de `Veloria` reutilizó JSON, verso y audio; no volvió a llamar a los modelos.
- El cliente de voz usa el endpoint NVCF que NVIDIA publica en la pestaña **Try API** del modelo Magpie, con campos multipart `text`, `language`, `voice`, `encoding` y `sample_rate_hz`.

## Pendiente y seguridad

Faltan las capturas auténticas de consola y del Explorador mostrando tamaño y duración. Una captura de diagnóstico mostró el editor `.env` y expuso parcialmente las claves NVIDIA en la imagen enviada a esta conversación. La copia temporal local se borró, pero la imagen del chat no se puede retirar desde aquí. Revoca ambas claves expuestas en NVIDIA y reemplázalas localmente antes de volver a ejecutar llamadas externas. No se han guardado capturas con secretos en `evidencias/`.