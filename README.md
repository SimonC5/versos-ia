# versos-ia

Programa de consola que crea un identificador estable para un mundo imaginario, genera un verso literario con una API de texto y guarda la lectura como archivo WAV.

## Requisitos

- Node.js 20.12 o superior
- npm
- Git
- Una clave válida del proveedor de texto y voz elegido

## Configuración

1. Ejecuta `npm install`.
2. Copia `.env.example` como `.env`.
3. Completa las claves y revisa los modelos según el proveedor elegido.
4. Ejecuta el programa con 5 argumentos.

```bash
npm start -- "Una tormenta eléctrica amenaza la ciudad flotante" "Aerópolis, un archipiélago de islas que flotan sobre las nubes" nostalgia miedo esperanza
```

El idioma de `VERSO_IDIOMA` debe coincidir con la voz configurada en `VOZ_NOMBRE`.

## Reflexiones

- El id se calcula sin la fecha para que los mismos datos siempre produzcan los mismos archivos. Si incluyeras `creadoEn`, cada ejecución tendría otro id y no se podrían reutilizar el verso ni el audio.
- El idioma del verso debe coincidir con el idioma de la voz para lograr una lectura natural. Una voz inglesa leyendo texto español puede pronunciar mal palabras y nombres.
- Una respuesta JSON contiene texto o metadatos que el programa debe interpretar. La respuesta de audio contiene bytes binarios; base64 convierte esos bytes a texto para transportarlos dentro de JSON.
- Si el audio se guarda con `utf-8`, los bytes binarios se convierten como texto y se dañan. Debe escribirse directamente desde el `Buffer`.
- Las llamadas de texto y voz consumen cuota. El programa reutiliza `versos/mundo_<id>.txt` y `audios/mundo_<id>.wav`, por lo que no repite una API si el archivo ya existe.
- La parte más difícil al usar IA fue diseñar instrucciones precisas y controles binarios. Se corrigieron la validación de argumentos, el truncado y el manejo de respuestas WAV.
