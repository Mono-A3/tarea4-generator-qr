# Generator QR

Aplicación web para generar códigos QR a partir de enlaces o texto. Está construida con HTML, CSS y JavaScript puro, y utiliza la librería [QRCode.js](https://davidshimjs.github.io/qrcodejs/) para el renderizado del código.

## Características

- Generación de QR a partir de un enlace.
- Descarga del QR en formato PNG.
- Interfaz sencilla y adaptable a móviles.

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

## Estructura

```text
tarea4-generator-qr/
├── index.html
├── app.js
├── styles.css
├── src/
│   └── favicon.svg
├── js/
├── tests/
└── docs/
```

## Historias de usuario

Las historias de usuario de la actividad se encuentran en `docs/HISTORIAS_DE_USUARIO.md`.

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta `LICENSE.md`.