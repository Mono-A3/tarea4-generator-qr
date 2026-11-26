# Historias de usuario

Este documento reúne las cinco historias de usuario que se implementaron en el proyecto Generator QR durante la Actividad 4. Cada historia indica la categoría de mantenimiento del SWEBOK con la que se relaciona, la rama de trabajo y los archivos que se modifican.

## HU-01. Validar el enlace antes de generar el QR

**Descripción.** Como usuario, quiero que el sistema compruebe que el contenido tenga formato de enlace `http://` o `https://` y muestre un mensaje de error cuando no sea válido, para no descargar un código QR que no funcione.

**Criterios de aceptación.**

- Si el campo está vacío, se muestra un mensaje de error y no se genera el QR.
- Si el tipo es “Enlace (URL)” y el texto no empieza por `http://` o `https://`, se muestra un mensaje de error.
- Si el enlace es válido, se genera el QR y el mensaje de error desaparece.
- El campo de entrada recibe el foco cuando hay un error.

**Categoría SWEBOK.** Correctiva / preventiva.

**Rama.** `feature/HU-01-validar-url`

**Commit.** `2c2282b`

**Archivos.** `js/validacion.js`, `index.html`, `app.js`, `styles.css`

## HU-02. Generar QR a partir de texto libre

**Descripción.** Como usuario, quiero poder generar un código QR con texto libre y no solo con enlaces, para compartir información que no corresponde a una URL.

**Criterios de aceptación.**

- El formulario permite elegir entre “Enlace (URL)” y “Texto libre”.
- En modo texto, se acepta cualquier texto de hasta 500 caracteres.
- En modo texto, el QR se genera con el contenido escrito.
- El historial guarda el tipo de contenido utilizado.

**Categoría SWEBOK.** Adaptativa.

**Rama.** `feature/HU-02-texto-libre`

**Commit.** `a67afc3`

**Archivos.** `index.html`, `app.js`, `js/validacion.js`

## HU-03. Elegir tamaño y color del QR

**Descripción.** Como usuario, quiero configurar el tamaño y el color del código QR para adaptarlo a una impresión o a una pantalla.

**Criterios de aceptación.**

- El formulario incluye un selector de tamaño con opciones de 200, 300 y 400 píxeles.
- El formulario incluye un selector de color.
- Al cambiar el tamaño o el color, el QR se vuelve a generar con las nuevas opciones.
- El botón de descarga continúa funcionando.

**Categoría SWEBOK.** Perfectiva.

**Rama.** `feature/HU-03-tamano-color`

**Commit.** `df31b74`

**Archivos.** `index.html`, `app.js`, `styles.css`

## HU-04. Historial de los últimos cinco QR

**Descripción.** Como usuario, quiero consultar los últimos cinco códigos QR generados y volver a utilizarlos, para no tener que escribir el enlace de nuevo.

**Criterios de aceptación.**

- El historial se guarda en `localStorage`.
- Se muestran como máximo cinco elementos.
- Cada elemento permite reutilizar el contenido y eliminarlo.
- Existe un botón para limpiar todo el historial.
- Si el historial está vacío, se muestra un mensaje informativo.

**Categoría SWEBOK.** Perfectiva.

**Rama.** `feature/HU-04-historial`

**Commit.** `8c00207`

**Archivos.** `js/historial.js`, `index.html`, `app.js`, `styles.css`

## HU-05. Página de pruebas de validación e historial

**Descripción.** Como mantenedor del proyecto, quiero una página de pruebas que verifique la validación de enlaces y el historial, para detectar regresiones antes de publicar un cambio.

**Criterios de aceptación.**

- La página `tests/test.html` ejecuta pruebas de `ValidacionQR.esURL` y `ValidacionQR.validar`.
- Se incluyen pruebas del historial con `localStorage`.
- La página muestra el resultado de cada prueba y un resumen final.
- El README explica cómo ejecutar las pruebas.

**Categoría SWEBOK.** Preventiva.

**Rama.** `feature/HU-05-pruebas`

**Commit.** `95cd33b`

**Archivos.** `tests/test.html`, `tests/test.js`, `README.md`