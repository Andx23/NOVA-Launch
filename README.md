# NOVA Launch — Final Polish

Landing page de NOVA Product Studio para presentar el servicio de fotografía profesional de productos.

## Stack
- React 19
- Vite 6
- JavaScript / JSX
- CSS3 responsive
- Formspree (formulario de cotización)

## Requisitos
- Node.js LTS
- npm

## Instalación y desarrollo
```bash
npm install
npm run dev
```

## Verificación de producción
```bash
npm run build
npm run preview
```

## Incluye
- Hero con propuesta de valor en español y CTA.
- Presentación del servicio y beneficios.
- Galería de direcciones visuales conceptuales (no se presentan como trabajos de clientes).
- Storytelling visual con scroll.
- Orientador interactivo con tres objetivos y recomendaciones.
- Conexión del orientador con el formulario.
- FAQ y llamadas a la acción.
- Formulario conectado al endpoint Formspree existente.
- Consentimiento explícito y aviso informativo de privacidad.
- Navegación responsive, indicadores de sección y animaciones respetuosas con `prefers-reduced-motion`.
- Metadatos SEO, Open Graph, favicon y robots.txt.
- Fotografías locales optimizadas en WebP.

## Formulario
El endpoint se conserva en `src/config/contact.js`:
`https://formspree.io/f/mwlbpjgv`

Se agregó el campo `privacy_consent` al envío. Después de desplegar, realiza un envío de prueba desde el dominio definitivo y confirma la recepción en el correo asociado a Formspree.

## Imágenes
Las imágenes utilizadas por el sitio están en `public/images/`, organizadas por categoría. El sitio referencia versiones WebP optimizadas. Los JPG originales se conservan como fuentes editables.

## Aviso de privacidad — acción obligatoria antes de publicar comercialmente
El aviso incluido es informativo y deliberadamente indica que NOVA Product Studio es un proyecto demostrativo. Antes de usarlo con clientes reales, el responsable debe:
1. Completar su identificación y datos de contacto reales.
2. Definir los canales y procedimientos para consultas y ejercicio de derechos.
3. Establecer plazos reales de conservación, destinatarios y demás condiciones del tratamiento.
4. Revisar la política integral con asesoría adecuada a la operación y jurisdicción aplicable.
5. Confirmar que el tratamiento y la transferencia a Formspree se describen correctamente.

El aviso incluido no constituye una certificación de cumplimiento legal.

## SEO y despliegue
Los metadatos base y `robots.txt` están listos. Una vez conocida la URL definitiva, agrega la URL canónica y genera `sitemap.xml` con ese dominio. No se inventa un dominio de producción dentro de este proyecto.

## Entrega Workana
Antes de dar por finalizado:
- Ejecutar `npm run build`.
- Probar formulario y consentimiento.
- Revisar móvil, tablet y escritorio.
- Comprobar enlaces, imágenes y accesibilidad básica.
- Publicar la landing.
- Tomar capturas de cada sección en escritorio y móvil.

## Actualización de interfaz — Motion Pass

Esta versión incorpora una capa de movimiento para dar a NOVA Launch una identidad más dinámica: entradas escalonadas en el hero, elementos flotantes, microinteracciones en tarjetas, imágenes con zoom cinematográfico, capítulos con transiciones, selección visual animada y estados interactivos en el cotizador/orientador. Se mantiene el contenido y la estructura existente.

Las animaciones respetan `prefers-reduced-motion` y se simplifican en pantallas pequeñas para conservar legibilidad y rendimiento.
