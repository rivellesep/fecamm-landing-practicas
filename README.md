# Landing de prueba: Federació Catalana de Malalties Minoritàries

> **Proyecto de prácticas, no oficial.** No es la web de la FECAMM ni está publicado en ninguno de sus dominios. Todas las páginas llevan `noindex` y un aviso de «web de prova, no oficial».

Versión de Enric del ejercicio «landing page para la FECAMM» (Programa de Formación Profesional - Internships), construida a partir de la propuesta de web v3 (25/11/2026). Albert hace su versión por separado; al final se comparan.

- **Previsualización:** https://fecamm-landing-practicas.enric-albert-federg.workers.dev
- **Documento de aprendizaje:** [APRENDIZAJE.md](APRENDIZAJE.md)

## Tecnología

| Pieza | Elección | Por qué |
| --- | --- | --- |
| Web | [Astro](https://astro.build) 7, salida estática | HTML real (lo que pide la sección 7 del briefing), sin JavaScript salvo vídeo, menú, formularios y preguntas |
| Contenido | Markdown/JSON en `src/content` y `src/data` | Cada cambio queda en el historial de Git |
| Edición | [Pages CMS](https://pagescms.org) (`.pages.yml`) | Editores no técnicos invitados por correo, sin cuenta de GitHub |
| Alojamiento | Cloudflare Workers (static assets), plan gratuito | HTTPS, CDN, sin coste; mismo servicio que en ejercicios anteriores |

La comparación con WordPress gestionado está en el documento de aprendizaje.

## Estructura de la página (briefing, sección 4)

1. Cabecera: logo, nombre completo, menú de 5 puntos y botones «Fes-te soci/a» y «Dona» siempre visibles (cabecera fija)
2. Qui som · 3. Temes forts · Presència institucional (solo actos «Fet») · 4. Els 20 projectes (con ficha) · 5. Acció · 6. Participa · 7. Donacions · 8. Actualitat i agenda · 9. Xarxes i comunitats · 10. Contacte · Pie con textos legales y Patient73

Lo que el briefing marca como pendiente se muestra con un marcador visible **[PENDENT]**: no se inventa ningún dato (Bizum, IBAN, cuota, entidades, enlaces de redes, grupos de WhatsApp, 18 de los 20 proyectos).

## Desarrollo

Requisitos: Node 22.12 o superior.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ con wrangler, como en Cloudflare
npm run verify     # comprueba que todas las páginas llevan noindex
npm run calidad    # Lighthouse móvil y escritorio + desbordamiento horizontal (resultados en calidad/)
```

## Publicación

`npx wrangler deploy` sube `dist/` al Worker `fecamm-landing-practicas` (configuración en `wrangler.jsonc`). No hay claves en el repositorio.

## Límites del ejercicio que respeta esta versión

- Sin contactar con la FECAMM ni publicar en fecamm.org.
- Sin datos reales de pago, de pacientes ni de grupos de WhatsApp.
- Formularios sin envío real (`method="dialog"`: no sale ningún dato, ni siquiera sin JavaScript).
- El bloque institucional solo publica los actos con estado «Fet» y fuente.
- El vídeo es un vídeo público de prueba (Game Jam 2024, canal del Ajuntament de Barcelona); el vídeo final no se publica.
- Logo y colores tomados del logo público de la federación solo como referencia.
