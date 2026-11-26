# Generator QR

Aplicación web para generar códigos QR a partir de enlaces o texto libre. Está construida con HTML, CSS y JavaScript puro, y utiliza [QRCode.js](https://davidshimjs.github.io/qrcodejs/) para el renderizado del código.

## Características

- Validación de enlaces `http://` y `https://` con mensajes de error.
- Generación de QR a partir de texto libre (hasta 500 caracteres).
- Selección de tamaño (200, 300 o 400 píxeles) y color.
- Historial de los últimos cinco códigos QR en `localStorage`.
- Descarga del QR en formato PNG.
- Página de pruebas sin dependencias externas.

## Cómo ejecutar el proyecto

1. Clona el repositorio:

   ```bash
   git clone https://github.com/Mono-A3/tarea4-generator-qr.git
   ```

2. Abre `index.html` en el navegador o levanta un servidor local:

   ```bash
   python3 -m http.server 8000
   ```

3. Visita `http://localhost:8000`.

## Pruebas

Abre `tests/test.html` en el navegador. La página ejecuta las pruebas de `ValidacionQR` y del historial, y muestra un resumen con el número de pruebas que pasaron.

## Estructura

```text
tarea4-generator-qr/
├── index.html
├── app.js
├── styles.css
├── src/
│   └── favicon.svg
├── js/
│   ├── validacion.js
│   └── historial.js
├── tests/
│   ├── test.html
│   └── test.js
└── docs/
    ├── HISTORIAS_DE_USUARIO.md
    └── CAPTURAS/
```

## Ramas de trabajo

- `main`: versión estable.
- `develop`: integración de las historias.
- `testing`: verificación antes de la liberación.
- `feature/HU-01-validar-url`
- `feature/HU-02-texto-libre`
- `feature/HU-03-tamano-color`
- `feature/HU-04-historial`
- `feature/HU-05-pruebas`

## Historias de usuario

Las cinco historias, con sus criterios de aceptación y la categoría de mantenimiento del SWEBOK, están en `docs/HISTORIAS_DE_USUARIO.md`.

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta `LICENSE.md`.