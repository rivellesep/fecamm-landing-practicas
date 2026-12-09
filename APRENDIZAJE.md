# Documento de aprendizaje: landing de la FECAMM (versión de Enric)

Ejercicio: landing page para la Federació Catalana de Malalties Minoritàries, a partir de la propuesta de web v3 (25/11/2026).

- Previsualización: https://fecamm-landing-practicas.enric-albert-federg.workers.dev
- Repositorio: https://github.com/rivellesep/fecamm-landing-practicas
- Entrega: 9/12/2026. El plazo era el lunes 7/12: llega con dos días de retraso.

Marcas que uso en todo el documento:

- **[medido]**: dato que sale de una herramienta, con la herramienta indicada.
- **[observado]**: lo he visto funcionar en el navegador, sin una cifra.
- **[estimado]**: lo deduzco; no está comprobado.

## 1. Decisión de tecnología: opción A frente a opción B

El briefing (sección 9) deja dos opciones: A, web propia en HTML/CSS/JS, o B, WordPress gestionado si el equipo tiene que editar sin ayuda técnica. El ejercicio prefiere un JAMstack ligero con un CMS basado en Git, como en FEDERG.

**Elección: opción A con un CMS encima.** Astro (web estática) + Pages CMS (editor visual sobre Git) + Cloudflare Workers (alojamiento gratuito).

| Criterio | A: Astro + Pages CMS + Cloudflare | B: WordPress gestionado |
| --- | --- | --- |
| Edición sin ayuda técnica | Formularios con campos en catalán; invitación por correo, sin cuenta de GitHub | Muy cómoda; el equipo seguramente ya la conoce |
| Coste | 0 € (planes gratuitos) [observado en este y anteriores ejercicios] | Hosting de pago; SiteGround solo es una propuesta, «preus per consultar» |
| Rendimiento | 100 en Lighthouse móvil [medido] | Depende del tema y los plugins [estimado: más lento sin trabajo de optimización] |
| Seguridad y mantenimiento | No hay servidor ni base de datos que actualizar | Actualizaciones de núcleo y plugins |
| Historial de cambios | Cada edición es un commit: se puede volver atrás | Revisiones de entradas; depende del plan |
| Texto real para buscadores e IA (sección 7) | HTML estático con todo el texto | También, si el tema es correcto |
| Riesgo | Si el equipo quiere páginas nuevas con diseño libre, necesita a alguien técnico | Plugins que rompen el diseño o la accesibilidad |

**Alternativas que he valorado y descartado:**

- *Sveltia o Decap CMS (como en FEDERG):* exigen que cada editor tenga cuenta de GitHub. Para el equipo de una federación de pacientes es una barrera.
- *HTML sin CMS:* cumple la opción A, pero el briefing dice que el contenido «es renova sovint» (campañas, cenas, noticias). Sin editor, cada cambio pasaría por una persona técnica.
- *WordPress (opción B):* sería mi segunda opción si la federación ya tiene a alguien que lo mantenga. Lo descarto para el ejercicio porque tiene coste y no se podía montar gratis con las mismas garantías.

**Contradicción detectada:** el briefing pide alojamiento en la Unión Europea (sección 9). Cloudflare es una CDN global con sede en EE. UU. Para la prueba vale, porque la web no guarda datos personales. Para la web real habría que decidir: o se aceptan las cláusulas de Cloudflare, o se usa un alojamiento de la UE (los mismos archivos estáticos funcionan en cualquier hosting).

## 2. Cómo se edita el contenido y quién lo haría

Quién: la persona de comunicación de la federación (o quien lleve hoy las redes), sin conocimientos técnicos.

Qué puede editar desde Pages CMS (configuración en `.pages.yml`):

| Colección | Qué cambia en la web |
| --- | --- |
| Dades generals | Mensaje principal, vídeo, misión, Bizum, IBAN, cuota, correos, redes, enlace a Patient73 |
| Temes forts | Los tres bloques destacados, con su botón |
| Els 20 projectes | Tarjeta y ficha de cada proyecto |
| Acció | Campañas activas (se pueden desactivar sin borrarlas) |
| Actualitat i agenda | Actividades y noticias; sin fecha salen como «Data per confirmar» |
| Presència institucional | Actos. **Solo se publican los que tienen estado «Fet»** |
| Preguntes freqüents | Las respuestas del módulo «Pregunta'ns» |
| Textos legals | Aviso legal, privacidad, cookies y accesibilidad |

Lo que el briefing marca como pendiente funciona así: si el campo está vacío, la web muestra **[PENDENT]**. Cuando Tresorería confirme el Bizum, se escribe en el campo y el marcador desaparece. Así nadie tiene que inventar un dato para que la página «quede bonita».

**Estado actual:** la web está publicada con `wrangler deploy` desde mi ordenador. Faltan dos conexiones que necesitan iniciar sesión en GitHub y Cloudflare:

1. Instalar la app de Pages CMS en este repositorio (en GitHub).
2. Conectar el repositorio en Cloudflare Workers Builds, para que cada edición del CMS se publique sola. En la web de la protectora tardaba entre 49 y 69 segundos [medido en el ejercicio anterior].

Hasta entonces, la edición con el CMS está configurada pero no probada en esta web.

## 3. Accesibilidad

| Comprobación | Herramienta | Resultado |
| --- | --- | --- |
| Auditoría automática (axe-core) en inicio, ficha de proyecto y página legal, móvil y escritorio | Lighthouse 13 (`npm run calidad`) | 100 en las 6 pasadas [medido] |
| Sin scroll horizontal a 320, 375, 768 y 1440 px | Puppeteer (`npm run calidad`) | Correcto [medido]. A 320 px desbordaba 43 px la franja de cifras: corregido |
| Navegación con teclado: enlace «Salta al contingut», foco visible en cabecera y botones | Chrome, tecla Tab | Correcto [observado] |
| Vídeo, módulo de preguntas (diálogo con Escape y botón de cerrar) y formularios | Chrome | Funcionan [observado] |
| Contraste | Lighthouse | Sin fallos [medido]. El turquesa claro del logo (#19b6c1) solo es decorativo; para texto y botones uso #00707a |

Decisiones de diseño que vienen del briefing (sección 8): letra de 19 px de base (Atkinson Hyperlegible Next, pensada para baja visión), botones de al menos 44 px de alto, nada de texto sobre fotos, menú de 5 puntos, frases cortas y estructura plana. En móvil, la tabla institucional se convierte en tarjetas para no tener que desplazarse de lado.

**Lo que falta:**

- Probar con un lector de pantalla real (NVDA o VoiceOver). Lighthouse no lo sustituye.
- Revisión manual de los criterios WCAG 2.2 que no se pueden automatizar (zoom al 200 %, orden de lectura, textos de los enlaces).
- Subtítulos: el reproductor los pide (`cc_load_policy=1`), pero dependen de que el vídeo final los tenga.
- Orden del foco en la cabecera de escritorio: va logo, botones y menú, mientras que visualmente el menú está en medio. Lo dejé así porque en móvil ese orden coincide con lo que se ve.

## 4. Rendimiento

Lighthouse 13 contra la web publicada, 9/12/2026 [medido]:

| Página | Móvil: rendimiento | Móvil: LCP | Escritorio: rendimiento | Escritorio: LCP |
| --- | --- | --- | --- | --- |
| Inicio | 100 | 1,1 s | 100 | 0,3 s |
| Ficha de proyecto | 100 | 0,8 s | 100 | 0,3 s |
| Privacidad | 100 | 0,8 s | 100 | 0,2 s |

Accesibilidad y buenas prácticas: 100 en todas. SEO: 69, solo porque la web lleva `noindex` a propósito (auditoría «is-crawlable»); el resto de auditorías de SEO pasan [medido].

Por qué es rápida: HTML estático, CSS incrustado, un solo tipo de letra, logo optimizado a WebP de 1-4 kB, y el vídeo de YouTube no se carga hasta que se pulsa el botón (tampoco carga nada de Google antes).

[estimado] Con las fotos reales (exposiciones, Minority Fest, Game Jam) y una portada del vídeo, el LCP en móvil subirá. Astro ya convierte y redimensiona las imágenes, así que espero mantenerlo por debajo de 2,5 s, pero no está medido. Tampoco hay datos de usuarios reales (Chrome UX Report), porque la web no tiene visitas.

## 5. Preguntas abiertas del briefing y cómo las he gestionado

| Tema | Qué dice el briefing | Qué he hecho |
| --- | --- | --- |
| Bizum, IBAN, cuota | PENDENT (tareas 5 y 7) | Marcador [PENDENT]. La maqueta muestra «1 €», pero la cuota está en «Confirmar Bizum, IBAN i quotes»: no la publico como dato |
| 20 proyectos | «Els 20 projectes», pero el catálogo habla de **23 fichas** «FECAMM - 2027 - N» | Contradicción. Hay 20 tarjetas: 2 con título (fichas 1 y 19, citadas en el briefing) y 18 [PENDENT] |
| Presencia institucional | Solo lo confirmado (sección 3). La maqueta enseña una tarjeta «PREVIST: Parlament Europeu i EMA» | Sigo la sección 3: se publican los 3 actos «Fet» con fuente. Los otros 3 están en el CMS sin publicar |
| Menú | Sección 4: Inici, Qui som, Acció, Participa, Contacte. La maqueta: Qui som, Projectes, Campanyes, Actualitat, Contacte | Uso el de la sección 4 (es el texto, la maqueta es «il·lustrativa») |
| Temas fuertes «desde la primera pantalla» | En la estructura salen en el bloque 3, después de Qui som | Los dos: accesos directos a los tres temas en la entrada, y el bloque completo en su sitio |
| Título «El pacient com a protagonista» | Por validar | Se muestra con [PENDENT] título por validar |
| Vídeo | Privado, 143 MB, sin autorizar | Vídeo público de prueba (Game Jam 2024, canal del Ajuntament de Barcelona) con aviso. Se cambia desde el CMS con el identificador de YouTube |
| Idiomas | Catalán, con castellano e inglés previstos: decisión abierta | Solo catalán. Astro admite rutas por idioma (`/es/`, `/en/`) si se decide; duplicaría el contenido a editar |
| Chatbot | Módulo propio o externo (Crisp, Tidio), pendiente del RGPD | Prototipo de módulo propio: preguntas frecuentes sin campo de texto. No recoge ningún dato, así que no hay nada que tratar |
| Analítica | «Analítica senzilla» | Sin analítica por ahora: así el aviso de cookies solo informa. Si se añade, Cloudflare Web Analytics funciona sin cookies [documentado por Cloudflare; no probado aquí] |
| Contacto | Correos y teléfono de la federación | Se muestran como texto, sin `mailto:`, para que nadie escriba a la federación desde una web de prueba |
| Patient73, redes, grupos de WhatsApp | Enlaces no facilitados (LinkedIn «no verificat») | [PENDENT] |
| Mapas de Cataluña y Europa | El institucional está pendiente | [PENDENT]; no he usado los mapas de entidades porque el briefing dice que no son el mapa institucional |
| Logo | No hay versión en alta resolución | Logo del briefing (705 × 216 px) como referencia; se ve bien al tamaño de la cabecera |

## 6. Qué he aprendido, dificultades y qué haría distinto

**Aprendido**

- Un briefing con pendientes se puede maquetar sin inventar nada: el marcador [PENDENT] convierte cada hueco en una tarea visible para la federación y para quien edite.
- La maqueta y el texto del briefing no siempre dicen lo mismo (menú, cuota, bloque institucional). Cuando chocan, he seguido el texto y lo he apuntado aquí.
- `method="dialog"` en un formulario fuera de un `<dialog>` no envía nada: sirve para formularios de prueba que no deben sacar datos ni siquiera sin JavaScript.

**Dificultades**

- El briefing estaba como PDF dentro de Notion. Leerlo en el visor no permitía copiar el texto: hubo que descargarlo y extraer el texto y las imágenes (logo y maqueta). El PDF se queda fuera del repositorio porque es un documento interno.
- Repetir la base técnica de la web de la protectora ahorró tiempo, pero las conexiones con GitHub y Cloudflare siguen necesitando que alguien inicie sesión.

**Qué haría distinto**

- Empezar antes: el ejercicio se entrega dos días tarde.
- Preguntar al principio por las contradicciones (20 o 23 proyectos, alojamiento en la UE) en vez de resolverlas por mi cuenta.
- Hacer la prueba con lector de pantalla antes de dar la accesibilidad por buena.
