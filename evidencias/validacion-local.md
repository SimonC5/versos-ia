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

## Pendiente

Las claves de `.env` no están configuradas con valores utilizables. Por ello no se han llamado servicios externos, ni se han generado versos o audios de dos mundos reales. Las capturas de ejecuciones exitosas, archivos generados, reutilización y duración de WAV deben añadirse después de configurar credenciales válidas. No se han creado artefactos simulados.