# NOVA Launch — fotografías organizadas

Esta versión del proyecto apunta a imágenes locales bajo `public/images`, separadas por categoría de uso:

- `hero/` — imágenes principales y detalle del hero.
- `portfolio/` — galería de proyectos de muestra.
- `visual-guide/` — imágenes del orientador visual.
- `scroll-story/` — escenas del relato interactivo al desplazarse.
- `contact/` — imagen de apoyo del formulario.
- `backgrounds/` — fondos fotográficos de secciones.

## Descargar los archivos de imagen

Por una limitación de conectividad del entorno donde se preparó este ZIP, los binarios originales de Unsplash no pudieron incluirse directamente. El ZIP sí contiene `DESCARGAR-FOTOGRAFIAS.ps1`, que descarga las seis imágenes originales y las copia a todas las carpetas donde se utilizan.

En Windows, abre PowerShell en la carpeta del proyecto y ejecuta:

```powershell
 powershell -ExecutionPolicy Bypass -File .\DESCARGAR-FOTOGRAFIAS.ps1
```

Después inicia el proyecto:

```powershell
npm.cmd run dev
```

## Fuentes y uso

Las URLs de origen corresponden a imágenes servidas por Unsplash. Revisa las condiciones/licencia vigentes de cada fotografía antes de usarla en una entrega comercial o presentarla como trabajo fotográfico propio. Las imágenes son referencias visuales de muestra, no sesiones realizadas por NOVA.
