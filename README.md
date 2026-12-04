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

Para usar NVIDIA tanto para texto como para voz, configura:

```env
TEXTO_API_KEY=nvapi-tu_clave_nvidia
TEXTO_URL=https://integrate.api.nvidia.com/v1/chat/completions
TEXTO_MODELO=nvidia/nemotron-3.5-lightning-30b-a3b
VOZ_API_KEY=nvapi-tu_clave_nvidia
VOZ_URL=https://877104f7-e885-42b9-8de8-f6e4c6303969.invocation.api.nvcf.nvidia.com/v1/audio/synthesize
VOZ_NOMBRE=Magpie-Multilingual.EN-US.Aria
VOZ_IDIOMA=en-US
VERSO_IDIOMA=English
```

```bash
npm start -- "Una tormenta eléctrica amenaza la ciudad flotante" "Aerópolis, un archipiélago de islas que flotan sobre las nubes" nostalgia miedo esperanza
```

El idioma de `VERSO_IDIOMA` debe coincidir con la voz configurada en `VOZ_NOMBRE`.
Configura claves NVIDIA válidas en `TEXTO_API_KEY` y `VOZ_API_KEY`; pueden ser iguales o distintas si tienen acceso a ambos servicios. La voz se genera con Magpie TTS Multilingual mediante la API NVCF.

## Errores que se pueden comprobar

Estos ejemplos ejercitan tres validaciones locales sin llamar a las API:

```bash
npm start
# Error: Debes indicar la situación, el mundo y 3 sentimientos.

npm start -- "Una tormenta" "Aerópolis" nostalgia miedo NOSTALGIA
# Error: Los 3 sentimientos deben ser distintos.

npm start -- "   " "Aerópolis" nostalgia miedo esperanza
# Error: Ningún argumento puede estar vacío ni contener solo espacios.
```

El primer error indica que faltan argumentos; el segundo detecta sentimientos repetidos aunque cambie el uso de mayúsculas; el tercero evita guardar datos incompletos. Los tres se validan antes de cualquier petición externa.

## Reutilización y archivos

Repite exactamente el mismo comando para comprobar que el programa informa que el verso y el audio ya existen. El identificador se basa en los argumentos, no en la fecha. Para cada mundo se generan `data/mundo_<id>.json`, `versos/mundo_<id>.txt` y `audios/mundo_<id>.wav`.

En Windows, abre `audios/` en el Explorador y activa la columna **Duración** desde **Ver > Detalles > Elegir columnas**. Captura el Explorador mostrando los dos WAV, su tamaño y su duración, además de las salidas de consola de la primera y segunda ejecución.

## Publicación en seco

`npm publish --dry-run` no publica el paquete, pero sí calcula qué archivos se incluirían. Para probar ambos casos sin alterar este repositorio ni exponer credenciales, haz la comprobación en una copia temporal que contenga `package.json`, `README.md`, `PROMPT.md`, `src/` y un `.env` con un valor ficticio:

1. Ejecuta `npm publish --dry-run` con una copia de `.gitignore`; confirma que `.env` no aparece.
2. En esa copia temporal, renombra `.gitignore` y repite el comando; confirma que el `.env` ficticio aparece en el listado.
3. Borra la copia temporal al terminar. Nunca retires el `.gitignore` del repositorio de trabajo ni uses una clave real para esta prueba.

Comprueba también `git ls-files`: `.env` no debe aparecer. `.env.example` sí puede estar versionado porque solo contiene valores de ejemplo.

## Reflexiones

- El id se calcula sin la fecha para que los mismos datos siempre produzcan los mismos archivos. Si incluyeras `creadoEn`, cada ejecución tendría otro id y no se podrían reutilizar el verso ni el audio.
- El idioma del verso debe coincidir con el idioma de la voz para lograr una lectura natural. Una voz inglesa leyendo texto español puede pronunciar mal palabras y nombres.
- Una respuesta JSON contiene texto o metadatos que el programa debe interpretar. La respuesta de audio contiene bytes binarios; base64 convierte esos bytes a texto para transportarlos dentro de JSON.
- Si el audio se guarda con `utf-8`, los bytes binarios se convierten como texto y se dañan. Debe escribirse directamente desde el `Buffer`.
- Las llamadas de texto y voz consumen cuota. El programa reutiliza `versos/mundo_<id>.txt` y `audios/mundo_<id>.wav`, por lo que no repite una API si el archivo ya existe.
- La parte más difícil al usar IA fue diseñar instrucciones precisas y controles binarios. Se corrigieron la validación de argumentos, el truncado y el manejo de respuestas WAV.
