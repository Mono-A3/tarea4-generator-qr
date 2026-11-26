# Changelog

## 1.1.0 — 2026-11-26

### Agregado

- HU-01: validación de enlaces `http://` y `https://` con mensajes de error.
- HU-02: generación de QR a partir de texto libre.
- HU-03: selección de tamaño y color del código QR.
- HU-04: historial de los últimos cinco códigos QR en `localStorage`.
- HU-05: página de pruebas de validación e historial.

### Cambiado

- README actualizado con instrucciones de ejecución y pruebas.
- Archivo `.gitignore` para evitar versionar archivos temporales.
- Licencia MIT para el nuevo repositorio.

### Flujo de trabajo

- Ramas `main`, `develop`, `testing` y cinco ramas `feature/HU-0X`.
- Integración de cada historia en `develop` mediante `merge --no-ff`.
- Liberación de la versión 1.1.0 en `main`.