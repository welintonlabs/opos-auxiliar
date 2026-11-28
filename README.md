# Opos Auxiliar — PWA

App de estudio estilo Duolingo para la oposición de Auxiliar Administrativo del Estado (Bloque I, 16 temas).
Es estática: HTML, CSS y JS sin build ni dependencias.

## Archivos
- `index.html` — la app entera (interfaz, lógica, racha, XP, audio con speechSynthesis)
- `questions.js` — `window.TEMAS` y `window.PREGUNTAS` (125 preguntas: [tema, pregunta, [4 opciones], índice correcta, explicación])
- `lessons.js` — `window.LECCIONES` (fichas `f` y parejas `p` por tema), `window.CAPITULOS` (reparto de fichas y preguntas por capítulo) y `window.HUECOS` (ejercicios de completar: la frase debe copiarse tal cual de una ficha, con la respuesta entre corchetes; si se cambia una ficha, cambiar también sus huecos)
- `ampliacion.js` — capítulos añadidos del Bloque I (fichas, huecos y preguntas juntos)
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` — PWA instalable y offline

## Despliegue
- Cuenta: **Welinton Labs** (nunca cuentas de Tótem).
- Hosting recomendado: GitHub Pages (o Firebase Hosting). Necesita HTTPS para que funcione el service worker.
- Subir los archivos tal cual a la raíz del sitio. Rutas relativas: funciona también en una subcarpeta.

## Actualizaciones
- Basta con publicar los archivos cambiados. En el móvil se cierra la app del todo y se vuelve a abrir (con conexión); no hay que desinstalar.
- GitHub Pages tarda uno o dos minutos en publicar cada cambio.
- Sin conexión, o si la red tarda más de 4 segundos, se usa la última copia guardada.
- No hace falta cambiar la versión de caché de `sw.js`. Si se añade un archivo nuevo, incluirlo en la lista `F` para que funcione sin conexión.

## Comprobar tras publicar
1. Abrir la URL en el móvil (Chrome en Android, Safari en iPhone).
2. Instalar: Android → menú ⋮ → «Instalar app». iPhone → Compartir → «Añadir a pantalla de inicio».
3. Activar el modo avión y abrir la app: debe cargar.

## Datos
El progreso se guarda en `localStorage` (clave `oposAux:v1`) del dispositivo. No hay backend.
