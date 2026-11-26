# Bitácora de comandos Git

Esta bitácora registra los comandos utilizados durante la Actividad 4. Las capturas correspondientes se deben guardar en `docs/CAPTURAS/` y se insertan en el informe final.

## 1. Instalación y versión

```bash
git --version
```

Resultado esperado: `git version 2.xx.x`.

Captura sugerida: `01-git-version.png`.

## 2. Clonación del repositorio

```bash
git clone https://github.com/Mono-A3/tarea4-generator-qr.git
cd tarea4-generator-qr
```

Captura sugerida: `02-git-clone.png`.

## 3. Estado del repositorio

```bash
git status
```

Captura sugerida: `03-git-status.png`.

## 4. Ramas

```bash
git branch
git branch -a
```

Captura sugerida: `04-git-branch.png`.

## 5. Creación de la rama de la historia

```bash
git checkout develop
git checkout -b feature/HU-01-validar-url
```

Captura sugerida: `05-git-checkout-branch.png`.

## 6. Preparación y confirmación de cambios

```bash
git add .
git status
git commit -m "fix(HU-01): validar URL antes de generar el QR"
```

Captura sugerida: `06-git-add-commit.png`.

## 7. Remoto

```bash
git remote -v
```

Captura sugerida: `07-git-remote.png`.

## 8. Envío de ramas

```bash
git push -u origin main
git push origin develop
git push origin testing
git push origin feature/HU-01-validar-url
git push origin feature/HU-02-texto-libre
git push origin feature/HU-03-tamano-color
git push origin feature/HU-04-historial
git push origin feature/HU-05-pruebas
```

Captura sugerida: `08-git-push.png`.

## 9. Historial

```bash
git log --oneline --graph --all
```

Captura sugerida: `09-git-log.png`.

## 10. Archivo .gitignore

```bash
cat .gitignore
```

Captura sugerida: `10-gitignore.png`.

## Commits principales

| Hash corto | Mensaje |
|---|---|
| c94f5c6 | chore: proyecto base generator-qr |
| 2c2282b | fix(HU-01): validar URL antes de generar el QR |
| a67afc3 | feat(HU-02): permitir QR a partir de texto libre |
| df31b74 | feat(HU-03): agregar tamaño y color configurables al QR |
| 8c00207 | feat(HU-04): agregar historial de los últimos cinco QR |
| 95cd33b | test(HU-05): agregar pruebas de validación e historial |
| 668bbf6 | merge: liberar versión 1.1.0 |