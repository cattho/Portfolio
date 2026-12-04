# Bitácora del portafolio

> Memoria permanente y cronológica del trabajo realizado en este proyecto. Aquí se documentan acciones, cambios, comprobaciones, decisiones, problemas encontrados y tareas pendientes.

## Contexto del proyecto

- **Propósito:** mantener y mejorar el portafolio profesional de Sebastian Giraldo.
- **Directorio de trabajo:** `D:\Archivos\Escritorio\portafolio`.
- **Tecnologías principales detectadas:** Next.js 14.1.0, React 18.2.0, React Bootstrap, Bootstrap y CSS.
- **Rutas existentes:** `/`, `/about`, `/projects` y `/resume`.
- **Funcionalidades existentes:** navegación, modo claro/oscuro, presentación personal, listado de habilidades, dos proyectos, enlaces sociales y visualización/enlace del CV.
- **URL local solicitada:** `http://localhost:3000`.
- **Estado del servidor local:** iniciado y verificado el 2026-12-03; los detalles y la vigencia del proceso están en la entrada de puesta en marcha.
- **Último commit observado durante la revisión inicial:** `8b56482`, del 2026-06-18, con el mensaje `reestructurando pagina de proyectos, cambios de estilos y agregando nuevos proyectos`.

## Cómo mantener esta bitácora

Cada jornada o bloque de trabajo debe agregar una entrada cronológica con:

1. Fecha y objetivo.
2. Acciones realizadas.
3. Archivos creados o modificados.
4. Motivo de los cambios y decisiones tomadas.
5. Comandos o comprobaciones ejecutados y sus resultados.
6. Problemas encontrados y su solución, si existe.
7. Pendientes y próximo paso recomendado.

No se debe registrar como completada ninguna acción que no haya sido realizada o verificada.

## Reglas permanentes del proceso

Establecidas por el usuario el 2026-12-03:

1. **Toda acción realizada en el proyecto debe quedar documentada en `bitacora.md`**, incluyendo cambios, comandos, comprobaciones, resultados y problemas relevantes.
2. **No ejecutar `git push` a ninguna rama hasta recibir autorización expresa del usuario.** La autorización para otras acciones no implica autorización para hacer push.

---

## Registro cronológico

### 2026-12-03 — Reapertura del proyecto y diagnóstico inicial

#### Solicitud del usuario

El usuario indicó que hacía tiempo que no entraba a su portafolio y pidió:

1. Abrirlo en el puerto 3000 para revisarlo.
2. Analizarlo e identificar qué le falta.
3. Crear `bitacora.md` como memoria permanente del proceso.

#### Estado inicial

- La sesión comenzó en modo de solo lectura, por lo que no se podían crear archivos ni iniciar procesos de desarrollo.
- `git status --short` y `git status --porcelain=v1` no mostraron cambios: el repositorio estaba limpio en ese momento.
- No se encontró ningún archivo `AGENTS.md` en el proyecto.
- No existía todavía `bitacora.md`.
- Una petición a `http://localhost:3000` no obtuvo respuesta; no había un sitio accesible en esa dirección durante la comprobación.

#### Revisión realizada

Se inspeccionaron, sin modificarlos, los siguientes elementos:

- Estructura general del repositorio.
- `package.json`, `package-lock.json`, `next.config.js`, `.gitignore` y `README.md`.
- Páginas de Next.js ubicadas en `pages/`.
- Componentes de inicio, presentación, proyectos, CV, navegación, partículas, preloader y selector de tema.
- Contexto del tema y hojas de estilos.
- Recursos públicos, manifiesto, `robots.txt`, ilustraciones y archivos de CV disponibles.
- Historial reciente de Git.
- Existencia de pruebas automatizadas y archivos de metadatos/documento de Next.js.
- Enlaces públicos de repositorios y demos.

No se encontraron archivos de pruebas `*.test.*` o `*.spec.*` dentro del proyecto.

#### Comprobaciones externas

| Recurso | Resultado |
| --- | --- |
| `https://playground-code.vercel.app` | La demo responde y muestra “Code Playground”. |
| `https://github.com/cattho/playgroundCode` | Repositorio público accesible. |
| `https://github.com/cattho/digital-catalog` | Repositorio público accesible. En su información aparece `digital-catalog-one.vercel.app` como sitio del proyecto. |
| URL de despliegue específica configurada actualmente para el catálogo en `Projects.jsx` | Lleva a una pantalla de inicio de sesión de Vercel; no funciona como demo pública para un visitante. |
| `https://digital-catalog-one.vercel.app` | Sitio público accesible; muestra “CatalogoYa - Vende por WhatsApp”. |

#### Limitaciones de la revisión

- El lector disponible no admitió el contenido de los dos PDF del CV.
- Se comprobó si estaba disponible `pdftotext` como alternativa, pero no estaba instalado.
- No se hizo todavía una inspección visual del sitio en ejecución ni una auditoría responsive en navegador.
- No se ejecutaron build, lint ni servidor durante la fase de solo lectura.

#### Diagnóstico resumido

**Corrección urgente**

- La demo del catálogo digital configurada en `src/components/Projects/Projects.jsx` utiliza una URL temporal de Vercel que exige iniciar sesión. La URL pública comprobada `https://digital-catalog-one.vercel.app` es la candidata para reemplazarla.

**Contenido y presentación profesional**

- Falta una vía directa de contacto: correo visible, CTA, formulario o sección equivalente.
- No existe un footer que cierre el sitio y facilite contacto/navegación.
- La propuesta profesional es genérica y no comunica claramente especialización, objetivos, disponibilidad ni resultados.
- Los dos proyectos tienen descripciones breves, pero carecen de casos de estudio, responsabilidades, retos, funcionalidades, resultados y etiquetas técnicas.
- Las imágenes de proyectos son ilustraciones de Undraw; serían más útiles capturas reales de los productos.
- La experiencia y las habilidades se apoyan principalmente en iconos, sin contexto ni nivel de dominio.
- Hay textos que necesitan corrección ortográfica y una redacción más específica.

**SEO y descubrimiento**

- No se encontró configuración de metadatos mediante `next/head` o el sistema correspondiente de Next.js.
- `public/index.html` es un residuo de Create React App y no actúa como documento principal de esta aplicación Next.js.
- Faltan títulos y descripciones por página, Open Graph, imagen social y sitemap.
- El manifiesto tiene `name` y `short_name` vacíos.
- Deben revisarse favicon, URL canónica y dominio definitivo.

**Accesibilidad y experiencia de uso**

- Los enlaces sociales formados solo por iconos no tienen nombres accesibles.
- Los iconos de tecnologías no incluyen texto visible.
- Hay textos alternativos genéricos como `about` y `card-img`.
- Se eliminan estilos de foco sin proporcionar un reemplazo adecuado.
- La regla global `user-select: none` impide seleccionar texto.
- Las animaciones no contemplan `prefers-reduced-motion`.
- Falta comprobar visualmente el texto animado y la navegación en pantallas móviles.

**Currículum**

- Existen dos PDF y solo uno se utiliza; falta confirmar cuál es la versión vigente.
- El archivo activo incluye `frontendjr` en su nombre, lo cual podría comunicar un posicionamiento desactualizado.
- El botón dice “Descargar CV”, pero abre el documento en otra pestaña en lugar de forzar la descarga.
- El visor nativo de PDF necesita una alternativa cómoda para dispositivos móviles.

**Mantenimiento técnico**

- Next.js 14.1.0 requiere revisión de actualizaciones y seguridad; todavía no se ha ejecutado una auditoría.
- No hay pruebas automatizadas.
- Hay dependencias y archivos heredados de Create React App que podrían ser innecesarios.
- Coexisten paquetes distintos de partículas; el componente actual utiliza `react-tsparticles`.
- Hay `console.log` de depuración en `src/components/Particle.jsx`.
- Se detectaron variables CSS usadas pero no definidas, incluidas `--hover-color`, `--section-background-color` y variables de sombra del selector de tema.
- El preloader impone una espera artificial de 1,2 segundos.
- Las imágenes todavía no aprovechan `next/image`.

#### Recomendación de orden de trabajo

Este orden es una propuesta, no una autorización para cambiar todo el sitio:

1. Iniciar el proyecto en el puerto 3000 y completar la revisión visual.
2. Corregir la URL pública de la demo del catálogo.
3. Definir una propuesta profesional y un medio de contacto claro.
4. Mejorar la presentación de los proyectos existentes antes de agregar más.
5. Resolver metadatos, accesibilidad y problemas técnicos verificados.
6. Revisar contenido y vigencia del CV con el usuario.

#### Cambio realizado al habilitarse la escritura

- El usuario pidió comenzar a crear la bitácora.
- Se creó este archivo `bitacora.md` en la raíz del repositorio.
- Se incorporó retrospectivamente toda la revisión anterior para no perder el contexto del proceso.
- No se modificó código de la aplicación en esta acción.

#### Pendientes inmediatos

- [x] Iniciar el servidor con el puerto 3000.
- [x] Confirmar que `http://localhost:3000` responde y abrirlo para el usuario.
- [ ] Revisar visualmente `/`, `/about`, `/projects` y `/resume` en navegador, incluyendo una vista móvil.
- [x] Registrar el resultado del servidor y de las comprobaciones HTTP en esta bitácora.
- [ ] Confirmar con el usuario la primera mejora a implementar después de la puesta en marcha.
- [ ] Revisar el contenido y la vigencia del CV con una herramienta compatible o con ayuda del usuario.

---

### 2026-12-03 — Reglas de colaboración y puesta en marcha local

#### Nuevas reglas establecidas por el usuario

- Todo el trabajo realizado debe anotarse en esta bitácora.
- No se debe ejecutar `git push` a ninguna rama sin autorización expresa del usuario.
- Ambas reglas quedaron incorporadas en la sección **Reglas permanentes del proceso** antes de iniciar el servidor.
- No se ejecutó ningún `git push`.

#### Primer intento de arranque

- **Comando:** `npm run dev -- --port 3000`.
- **Shell:** `sh_23db8b069001XyMNOcrjhdftBz`.
- **PID informado:** `1828`.
- Next.js 14.1.0 quedó listo en `http://localhost:3000` después de aproximadamente 7,1 segundos.
- La ruta `/` compiló correctamente y una petición HTTP devolvió el HTML del inicio.
- Next.js mostró el aviso de que la base `caniuse-lite` está desactualizada. No se actualizó porque esta jornada solo buscaba poner el sitio en marcha.
- La herramienta detuvo el proceso al alcanzar su límite inicial de 120 segundos; terminó con código `143` (`SIGTERM`). No fue un error de compilación de la aplicación.
- La primera llamada para abrir el navegador se ejecutó, pero la comprobación posterior de las cuatro rutas no pudo conectar porque el servidor ya había sido detenido por ese límite. Esos errores de conexión no se contabilizan como fallos de las páginas.

#### Segundo arranque con tiempo ampliado

- **Comando:** `npm run dev -- --port 3000`.
- **Shell:** `sh_23dbda24e001pNp2wBR4jU9G1i`.
- **PID informado:** `5848`.
- **Límite configurado:** 3.600.000 ms (una hora), para evitar otra detención a los dos minutos.
- Se comprobó mediante HTTP que `/`, `/about`, `/projects` y `/resume` devuelven el contenido esperado.
- Se ejecutó `Start-Process "http://localhost:3000"` para abrir nuevamente el portafolio en el navegador predeterminado, esta vez con el servidor activo.
- El servidor quedó ejecutándose en segundo plano al terminar esta entrada. Su vigencia está limitada por la herramienta; si se detiene, se debe volver a iniciar y anotarlo aquí.

#### Archivos afectados

- `bitacora.md`: se añadieron las reglas permanentes, el estado de las tareas y los resultados de los dos arranques.
- No se modificó el código fuente de la aplicación.
- Next.js pudo actualizar sus archivos temporales de `.next/` como parte normal del arranque; ese directorio está ignorado por Git.

#### Verificación y alcance

- **Completado:** disponibilidad HTTP de las cuatro rutas y apertura del navegador.
- **Pendiente:** evaluación visual real en navegador, interacción, responsive y consola del navegador. Las respuestas HTTP no sustituyen esa revisión.

---

### 2026-12-03 — Primera jornada de correcciones integrales

#### Objetivo y alcance solicitado

El usuario autorizó comenzar con las correcciones propuestas y dio estas indicaciones:

- Integrar cualquier elemento nuevo, especialmente el footer, de forma coherente con el diseño actual.
- Incorporar llamadas a la acción y medios de contacto reales.
- **Teléfono/WhatsApp:** `+57 320 445 3950`.
- **Correo:** `jusegiraldo76@gmail.com`.
- Mantener el sitio en español por ahora. La posibilidad de tenerlo en dos idiomas queda aplazada para una fase posterior; no se implementará internacionalización en esta jornada.

#### Primera tanda prevista

1. Corregir el enlace público de la demo del catálogo.
2. Añadir CTA, contacto y footer adaptados a los temas claro y oscuro.
3. Mejorar propuesta profesional, textos y presentación de proyectos sin inventar experiencia ni resultados.
4. Resolver problemas básicos de accesibilidad, metadatos y descarga del CV.
5. Corregir variables CSS y retirar registros de depuración.
6. Ejecutar comprobaciones, revisar el resultado y registrar tanto lo completado como lo pendiente.

#### Registro de ejecución

**Punto de partida**

- Antes de modificar la aplicación, `git status --short` mostraba únicamente `?? bitacora.md`; no había otros cambios del usuario que pudieran ser sobrescritos.
- Se buscaron herramientas de navegador automatizado y paquetes locales de Playwright/Puppeteer para hacer capturas. No estaban disponibles; tampoco se encontraron comandos `msedge`, `chrome` o `chromium` en el `PATH`. Por este motivo, la validación se hizo con HTTP, lint y build, y la revisión visual queda pendiente.

**Contacto, CTA y footer**

- Se creó `src/components/Footer.jsx` con una llamada a la acción global, correo, teléfono, WhatsApp, redes sociales y cierre del sitio.
- El correo usa `mailto:jusegiraldo76@gmail.com`, el teléfono usa `tel:+573204453950` y WhatsApp usa `https://wa.me/573204453950` con un mensaje inicial predefinido.
- Se añadieron nombres accesibles a los enlaces de iconos y `rel="noopener noreferrer"` a los enlaces externos.
- Se creó `src/styles/footerStyles.css`, utilizando las variables del tema, la tipografía y el color naranja existentes. Incluye distribución responsive y estados hover/focus.
- El footer se integró en `pages/_app.js` para que esté disponible en todas las páginas.
- Se añadieron botones “Ver mis proyectos” y “Contactarme” en el inicio.

**Contenido y proyectos**

- Se corrigió la demo de CatalogoYa en `src/components/Projects/Projects.jsx` a `https://digital-catalog-one.vercel.app`.
- Se reorganizaron los datos de los proyectos en una colección y se renderizan mediante `map`, evitando duplicar tarjetas.
- Cada proyecto muestra ahora una descripción más concreta, funcionalidades principales, tecnologías y acciones “Ver código”/“Ver demo”.
- Se mejoró la presentación de las tarjetas sin cambiar la identidad visual, y se incorporaron imágenes mediante `next/image`.
- Se conservaron las ilustraciones actuales: las capturas reales de los productos quedan como mejora pendiente.
- Se reescribió la presentación del inicio y de “Sobre mí” usando únicamente información conocida; no se inventaron años de experiencia, clientes ni resultados.
- Se corrigieron acentos y redacción, se redujo el listado genérico del efecto de escritura y se añadió una propuesta centrada en JavaScript, React, Next.js y Node.js.
- Las tecnologías y herramientas ahora incluyen nombres visibles. Su rejilla se ajustó para mantener dos columnas en pantallas pequeñas.

**SEO, estructura y accesibilidad**

- Se creó `src/components/SEO.jsx` y se añadieron títulos y descripciones específicos a `/`, `/about`, `/projects` y `/resume`.
- Se incorporaron metadatos Open Graph y Twitter básicos. La URL canónica, `og:url`, `og:image` y el sitemap quedan pendientes del dominio definitivo.
- Se creó `pages/_document.js` con `lang="es"`, enlaces correctos a los favicones y al manifest.
- Se completó `public/Assets/favicon/site.webmanifest` con nombre, descripción, `start_url`, rutas reales de iconos y colores.
- Se añadió un enlace “Saltar al contenido principal” y el elemento semántico `<main>`.
- Se retiró el preloader artificial de 1,2 segundos del flujo de `pages/_app.js`; el componente y sus estilos heredados todavía permanecen sin uso para una limpieza posterior.
- Se añadieron textos alternativos descriptivos, nombres accesibles en redes, jerarquía de encabezados y estilos `:focus-visible`.
- Se eliminó `user-select: none` y se añadió tratamiento de `prefers-reduced-motion`, incluida una alternativa estática al efecto de escritura y la ocultación de partículas.
- Se corrigieron las variables CSS del tema, incluidas las sombras del selector, y se eliminaron referencias a variables inexistentes.
- Se reorganizó la cascada de variables para que los valores fallback de `:root` no sobrescriban el tema oscuro.
- Se ajustó el contraste de los botones naranja y se conservaron los temas claro y oscuro.

**Currículum**

- “Descargar CV” ahora incluye el atributo `download="CV-Sebastian-Giraldo.pdf"`.
- Se añadió una acción separada para abrir el PDF en otra pestaña.
- Se incorporaron encabezado, descripción, nombre accesible para el visor y estilos responsive.
- No se cambió el archivo PDF ni su nombre interno porque su contenido y vigencia todavía no han sido revisados con el usuario.

**Mantenimiento dentro de esta tanda**

- Se retiraron los `console.log` de `src/components/Particle.jsx` y el callback de carga que solo se usaba para depurar.
- Se eliminaron importaciones y estilos duplicados o sin uso dentro de los archivos modificados.
- Las imágenes existentes se migraron a `next/image` con rutas absolutas o importaciones estáticas.
- `package.json` ahora extiende `next/core-web-vitals` en ESLint en lugar de la configuración heredada de Create React App.
- No se actualizaron versiones de Next.js, React u otras dependencias en esta jornada.

#### Archivos creados

- `src/components/Footer.jsx`.
- `src/components/SEO.jsx`.
- `src/styles/footerStyles.css`.
- `pages/_document.js`.

#### Archivos modificados

- Configuración y páginas: `package.json`, `pages/_app.js`, `pages/index.js`, `pages/about.js`, `pages/projects.js` y `pages/resume.js`.
- Inicio: `src/components/Home/Home.jsx`, `Home2.jsx` y `Type.jsx`.
- Sobre mí: `src/components/About/About.jsx`, `AboutCard.jsx`, `Techstack.jsx` y `Toolstack.jsx`.
- Proyectos: `src/components/Projects/Projects.jsx` y `ProjectCards.jsx`.
- Otros componentes: `src/components/Resume/ResumeNew.jsx` y `src/components/Particle.jsx`.
- Estilos: `src/styles/App.css`, `aboutStyles.css`, `homeStyles.css`, `index.css`, `projectsStyles.css`, `resumeStyles.css` y `style.css`.
- Manifest: `public/Assets/favicon/site.webmanifest`.
- Documentación: `bitacora.md`.

#### Verificaciones realizadas

- `npm run lint -- --no-cache`: la primera ejecución no encontró errores, pero avisó que faltaba el plugin oficial de Next.js. Después de corregir `eslintConfig`, la segunda ejecución terminó con **0 errores y 0 advertencias de ESLint**.
- Persistió el aviso informativo de que `caniuse-lite` está desactualizado; no se actualizó en esta tanda.
- `/`, `/about`, `/projects` y `/resume` respondieron con **HTTP 200** después de los cambios.
- Las cuatro páginas devolvieron `lang="es"`, el footer y sus títulos correspondientes.
- En `/projects` se confirmó la presencia de `https://digital-catalog-one.vercel.app` y la ausencia de la antigua URL `digital-catalog-jbm9zgqzm...`.
- En el inicio se confirmaron los enlaces `mailto:`, `tel:` y `wa.me` con los datos proporcionados.
- En `/resume` se confirmó el atributo de descarga.
- El manifest y el PDF activo respondieron con **HTTP 200**.
- `git diff --check` no reportó errores de whitespace. Git mostró únicamente avisos informativos de conversión futura de LF a CRLF en Windows.
- Se detuvo temporalmente el proceso que escuchaba en el puerto 3000 (PID `11552`) para separar desarrollo y compilación.
- `npm run build` finalizó correctamente: lint, validación, compilación, generación de seis páginas estáticas (incluidos `/404` y recursos internos) y recolección de trazas.
- El build mostró avisos no bloqueantes sobre `caniuse-lite`, la dependencia opcional `sharp` y mensajes `SIGTERM` de procesos del compilador; a pesar de esos mensajes, informó `Compiled successfully` y completó todas las rutas.
- Se reinició el servidor con `npm run dev -- --port 3000`: shell `sh_23de77492001PrrWLcfv1dVy7R`, PID informado `10216`, límite de una hora.
- Se volvió a comprobar el inicio y se abrió `http://localhost:3000` en el navegador predeterminado.

**Incidencias de las comprobaciones, no de la aplicación**

- Dos intentos de verificación con `node -e` fallaron por el escape de comillas en PowerShell. Se sustituyeron por una comprobación nativa de PowerShell que sí terminó correctamente.
- Una comprobación de contacto intentó asignar `$home`, que es una variable reservada de solo lectura en PowerShell. Se repitió con `$homeHtml` y los tres enlaces fueron confirmados.
- Estos errores de comandos quedan documentados para no confundirlos con fallos del portafolio.

#### Resultado y pendientes

- La primera tanda quedó implementada y el sitio actualizado está disponible en `http://localhost:3000` mientras el proceso informado siga activo.
- No se ejecutó `git commit` ni `git push`.
- [ ] Revisar visualmente el resultado en escritorio y móvil, incluyendo navegación, temas, consola y visor del CV.
- [ ] Sustituir las ilustraciones por capturas reales de los proyectos.
- [ ] Definir dominio para canonical, `og:url`, `og:image` y sitemap.
- [ ] Confirmar la versión vigente del CV, revisar su contenido y renombrar/depurar los PDF si procede.
- [ ] Planificar una segunda tanda para actualizaciones de dependencias, `caniuse-lite`, evaluación de `sharp`, limpieza de paquetes heredados y pruebas automatizadas.
- [ ] Implementar dos idiomas en una fase posterior, como pidió el usuario; no se añadió ninguna estructura de i18n en esta tanda.

---

### 2026-12-03 — Refinamiento UX/UI del Hero, cierre y fondo global

#### Solicitud exacta del usuario

1. Eliminar los textos duplicados/superpuestos del Hero y mantener saludo, nombre y una sola descripción breve.
2. Restaurar la animación de especialidades en naranja, reservar altura para evitar CLS, impedir desbordes y respetar `prefers-reduced-motion`.
3. Revisar espaciado, alineación y bordes de los CTA.
4. Eliminar por completo la sección intermedia “ENCUÉNTRAME EN / Siéntete libre de conectar conmigo”, conservando las redes del footer.
5. Mantener la tarjeta de contacto y el footer inferior, ajustando únicamente el equilibrio de sus espacios verticales.
6. Verificar contraste y estado accesible/visual del selector de tema.
7. No introducir librerías innecesarias ni romper la estructura actual.
8. Recuperar el fondo de estrellas, que al usuario le gustaba, y hacerlo visible en todas las secciones.

#### Causa inicial identificada

El texto fijo del componente `Type.jsx` utilizaba la clase `sr-only`. Bootstrap 5 utiliza `visually-hidden`; al no existir esa regla de ocultación en el proyecto, el texto pensado solo para lectores de pantalla podía aparecer visualmente junto a la animación.

#### Ejecución realizada

**Hero y animación**

- Se sustituyó `sr-only` por la clase real de Bootstrap 5 `visually-hidden`, eliminando la causa de la descripción duplicada visible.
- Se mantuvo el saludo, el nombre y una única descripción de valor en `Home.jsx`.
- `Type.jsx` ahora rota estas especialidades con la librería ya existente, sin añadir dependencias:
  - “Desarrollador Web Frontend”.
  - “Especialista en React y Next.js”.
  - “Desarrollador Full Stack con Node.js”.
- La animación conserva el acento naranja y utiliza tiempos de escritura, borrado y pausa definidos.
- `.home-typewriter` reserva `88px` de altura mínima en escritorio y `104px` en móvil, usa flexbox para centrar el contenido y evita saltos de layout entre roles.
- Se añadieron `width/max-width: 100%`, `overflow-wrap: anywhere`, `white-space: normal` y una altura de línea controlada para impedir desbordamientos.
- Con `prefers-reduced-motion`, se oculta la animación y se muestra una única alternativa estática. El texto completo de especialidades permanece disponible para lectores de pantalla sin hacerse visible.
- Los CTA tienen ahora `32px` de separación superior, `4px` de espacio para no cortar foco/bordes, borde completo de `2px`, altura mínima de `48px` y distribución flexible. En pantallas de hasta `480px` se apilan y ocupan todo el ancho.

**Limpieza del cierre**

- Se eliminó por completo de `Home2.jsx` el bloque “ENCUÉNTRAME EN / Siéntete libre de conectar conmigo”, junto con sus iconos e importaciones.
- Se retiraron sus selectores CSS sin uso.
- Las redes sociales se conservaron únicamente en el footer global.
- La tarjeta de contacto, sus botones, datos y el footer inferior no cambiaron de contenido ni estructura.
- Se redujeron los espacios verticales: la sección de presentación pasó a `32px 0 56px`, el footer a `32px 0 24px` y el margen inferior de la tarjeta a `40px` (`32px` en móvil). El padding superior móvil del footer quedó en `24px`.

**Fondo de estrellas global**

- Se movió `<Particle />` desde `Home.jsx` a `pages/_app.js`, de modo que existe una sola instancia persistente para todas las rutas.
- La capa es fija, ocupa toda la ventana, está detrás del contenido y tiene `pointer-events: none` para no interferir con CTA, navegación, formularios o enlaces.
- Se añadió `#main-content` con stacking controlado y se retiraron fondos opacos de la presentación del inicio, proyectos y footer para permitir que las estrellas se vean también entre secciones y en el cierre.
- Las tarjetas conservan sus propios fondos para mantener la legibilidad.
- El color y la opacidad de las estrellas se adaptan al tema: gris en claro y blanco en oscuro. Se mantuvo el movimiento sutil y la densidad de 160 partículas.
- Con `prefers-reduced-motion`, la capa sigue ocultándose mediante la regla global ya existente.
- No se añadió ninguna librería; se reutilizaron `react-tsparticles` y `tsparticles-slim`.

**Selector de tema**

- El botón ahora expone `aria-pressed` y un `aria-label` que indica tanto el modo activo como la acción disponible.
- Se añadió `title` con la acción y se ocultó el emoji a lectores de pantalla para evitar anuncios redundantes.
- Se reforzaron borde, contraste del thumb, estado oscuro con borde naranja y alineación del icono.
- Se conservaron las posiciones existentes del thumb y la lógica del tema.

#### Archivos modificados en esta jornada

- `pages/_app.js`.
- `src/components/Home/Home.jsx`, `Home2.jsx` y `Type.jsx`.
- `src/components/Particle.jsx`.
- `src/components/ThemeToggle/ThemeToggle.jsx` y `ThemeToggle.css`.
- `src/styles/App.css`, `homeStyles.css`, `footerStyles.css` y `projectsStyles.css`.
- `bitacora.md`.

#### Comprobaciones y resultados

- Una búsqueda posterior confirmó que no quedan `sr-only`, textos del bloque social eliminado ni selectores sociales del inicio. Solo queda el montaje global de `<Particle />` y su definición.
- `npm run lint -- --no-cache`: **0 errores y 0 advertencias de ESLint**. Continúa el aviso externo de `caniuse-lite` desactualizado.
- `/`, `/about` y `/projects` se comprobaron mediante peticiones HTTP después de los cambios; `/resume` se incluyó en la comprobación automatizada de partículas/footer.
- El HTML de inicio contiene exactamente una capa `tsparticles`; `/about`, `/projects` y `/resume` también contienen exactamente una.
- Se verificó que “ENCUÉNTRAME EN” y la antigua frase duplicada “Desarrollador web con React y Next.js” ya no aparecen en el inicio.
- Se verificó que la tarjeta de contacto permanece en todas las páginas y que el toggle incluye `aria-pressed="true"` en el estado oscuro renderizado inicialmente.
- Se detuvo temporalmente el servidor del puerto 3000 (PID `7492`) antes de compilar.
- `npm run build`: compilación y generación de las seis páginas estáticas completadas correctamente. Persistieron avisos no bloqueantes de `caniuse-lite` y un mensaje `SIGTERM` del cliente del compilador, pero Next.js informó `Compiled successfully` y completó el build.
- `git diff --check`: sin errores de whitespace; solo avisos informativos de conversión LF/CRLF en Windows.
- Se reinició el servidor con shell `sh_23e021fcb001Gqdh2E9tFQuJkw`, PID informado `2360` y límite de una hora.
- Se comprobó nuevamente `/` y se abrió `http://localhost:3000` en el navegador predeterminado.

#### Alcance de la validación y pendientes

- No se añadieron librerías, no se cambió el contenido del footer y no se ejecutó `git commit` ni `git push`.
- Queda pendiente la confirmación visual del usuario en escritorio y móvil: rotación de roles, visibilidad de estrellas en ambos temas, transición al footer y ausencia de cortes. Las pruebas HTTP, estáticas y de build no sustituyen esa inspección visual.
- Si la inspección detecta un ajuste necesario, se documentará aquí antes de cerrar esta fase.

#### Corte de energía y comprobación de integridad

- Después del refinamiento, el reinicio del entorno canceló el servidor `sh_23e021fcb001Gqdh2E9tFQuJkw`. Se volvió a iniciar una sola vez como `sh_23e083b27001ZlaK6hSQIXEbGw` (PID informado `7468`) y el inicio respondió correctamente; no se repitieron cambios ni build.
- Un segundo reinicio, que el usuario identificó como consecuencia de un corte de energía, canceló también ese proceso de desarrollo.
- Tras el corte se revisaron directamente `Type.jsx`, `pages/_app.js` y esta bitácora: los cambios guardados seguían completos e íntegros.
- `git status --short` mostró exactamente los archivos modificados/creados durante el trabajo, sin indicios de pérdida o archivos inesperados.
- `git diff --check` terminó correctamente. Los avisos LF/CRLF son informativos y habituales en Windows, no corrupción.
- `git fsck --no-dangling --no-progress` terminó correctamente, sin reportar daño en la base de objetos de Git.
- **Conclusión:** no se detectó daño en el código, los archivos nuevos, la bitácora ni el repositorio. Lo único cancelado fue el servidor local de desarrollo, que se puede volver a iniciar cuando el usuario lo solicite.
- No se repitió el build ya completado antes del corte y no se ejecutó `git commit` ni `git push`.

---

### 2026-12-03 — Migración del gestor de paquetes a pnpm

#### Solicitud y criterio de migración

El usuario pidió migrar completamente el proyecto de npm a pnpm, no dejar artefactos operativos de npm y arrancar el servidor al finalizar.

Alcance acordado:

- Sustituir el lockfile de npm por `pnpm-lock.yaml`.
- Declarar pnpm como gestor del proyecto.
- Reinstalar las dependencias con pnpm y eliminar el `node_modules` anterior.
- Eliminar `package-lock.json` y actualizar `.gitignore`/README.
- Usar pnpm para instalación, lint, build y servidor.
- Conservar en la bitácora los comandos npm históricos únicamente como registro fiel de acciones pasadas; no forman parte del flujo vigente.
- No hacer commit ni push sin autorización.

#### Ejecución

**Preparación completada**

- Se comprobó `node --version`: `v24.22.1`.
- Se comprobó `pnpm --version`: `12.6.0`; ya estaba disponible y no fue necesario instalar un gestor global.
- No había servidor activo en el puerto 3000 antes de la migración.
- `git status --short` mostró los cambios existentes del portafolio y ninguna modificación ajena inesperada.
- `package.json` declara ahora `"packageManager": "pnpm@12.6.0"`.
- Se movieron `react-tsparticles` y `typewriter-effect` de `devDependencies` a `dependencies`, conservando sus versiones, porque son importaciones directas de la aplicación.
- No se actualizaron versiones de librerías como parte de la migración.
- `README.md` ahora documenta únicamente el flujo vigente con pnpm: instalación, desarrollo, lint, build y arranque de producción.
- `.gitignore` ignora `/.pnpm-store` y `pnpm-debug.log*`; se retiró la entrada de logs de npm.
- Se comprobó que ambas ediciones de `.gitignore` quedaron presentes.

**Limpieza e instalación**

- Tras verificar que el directorio resuelto era exactamente `D:\Archivos\Escritorio\portafolio`, se eliminaron `package-lock.json`, `node_modules` y `.next` para evitar reutilizar artefactos de la instalación anterior.
- Se lanzó `pnpm install --store-dir .pnpm-store` para crear una instalación completamente nueva y mantener el store dentro del proyecto, ignorado por Git.
- La instalación superó el tiempo de espera inicial de 300 segundos y continuó en segundo plano con shell `sh_23e1df5ef001HLUPG9bX4q24Ef`, PID informado `11328`. No se inició una segunda copia.

**Aprobación restrictiva de scripts**

- La primera instalación descargó los paquetes, pero terminó con `ERR_PNPM_IGNORED_BUILDS`: pnpm 12 exigía decidir qué hacer con scripts de `@tsparticles/engine`, `core-js`, `core-js-pure`, `react-tsparticles` y `tsparticles-engine`.
- Se revisaron los scripts locales antes de decidir. Eran mensajes de bienvenida/financiación y comprobaciones de compatibilidad, no compilaciones de binarios necesarias.
- Se ejecutó `pnpm approve-builds` con denegación individual para esos cinco paquetes, sin `--all` y sin habilitar builds indiscriminadamente.
- Se generó `pnpm-workspace.yaml` con `allowBuilds: false` para cada uno. Esto hace que la decisión quede versionada y sea reproducible.
- Una nueva ejecución de `pnpm install --store-dir .pnpm-store` terminó correctamente en 520 ms.

**Resolución de peers y limpieza**

- `pnpm peers check` detectó inicialmente que `react-scripts@5.0.1`, resto de Create React App, provocaba una resolución incompatible de TypeScript.
- Ese paquete no se usaba en los scripts ni en el código del proyecto Next.js.
- Se ejecutó `pnpm remove react-scripts --store-dir .pnpm-store`, eliminando 895 paquetes innecesarios del árbol.
- Una nueva ejecución de `pnpm peers check` terminó con `No peer dependency issues found`.
- `pnpm list --depth 0` confirmó las 11 dependencias de ejecución y 4 dependencias de desarrollo restantes, resueltas mediante pnpm.

**Verificación de reproducibilidad**

- `pnpm install --frozen-lockfile --offline --store-dir .pnpm-store` no pudo completar la verificación de políticas porque la metadata de `baseline-browser-mapping` no estaba en la caché offline (`ERR_PNPM_NO_OFFLINE_META`). No se desactivaron políticas ni se cambió el lockfile.
- La comprobación con acceso a metadata, `pnpm install --frozen-lockfile --store-dir .pnpm-store`, sí terminó correctamente: lockfile válido, políticas de cadena de suministro superadas para 492 entradas y ninguna modificación de dependencias.

**Lint y build**

- `pnpm run lint -- --no-cache`: 0 errores y 0 advertencias de ESLint.
- El primer `pnpm run build` detectó que la nueva resolución permitida por el rango de `react-icons` (`5.7.0`) ya no exporta `SiSlack`; `/about` falló al prerenderizarse.
- Se sustituyó ese único icono por `FaSlack` en `src/components/About/Toolstack.jsx`, conservando la librería, el nombre visible y el diseño. No se añadió ninguna dependencia.
- El segundo `pnpm run build` terminó correctamente: compilación, seis páginas estáticas generadas y recolección de trazas sin errores.

**Servidor y comprobación final**

- Se arrancó el proyecto exclusivamente con `pnpm dev --port 3000`.
- Shell: `sh_23e3be0e000180cEM3H7rNMrsl`; PID informado: `3892`; límite de ejecución de una hora.
- `/`, `/about`, `/projects` y `/resume` respondieron con el contenido esperado después de migrar.
- Se abrió `http://localhost:3000` en el navegador predeterminado.
- `package-lock.json` no existe y aparece como eliminado en Git.
- `.npmrc` no existe; no se creó ninguna configuración con ese nombre.
- `pnpm-lock.yaml` y `pnpm-workspace.yaml` existen.
- `README.md`, `package.json`, `.gitignore` y `pnpm-workspace.yaml` contienen 0 referencias operativas a npm. Las menciones de esta bitácora son únicamente históricas.
- `git diff --check` terminó correctamente; solo mostró los avisos informativos LF/CRLF ya conocidos.
- La instalación mostró avisos de deprecación para dependencias ya existentes (Next.js 14, ESLint 8, tsParticles y subdependencias antiguas) y una actualización disponible de pnpm. No se aplicaron actualizaciones porque estaban fuera del alcance de cambiar de gestor sin alterar versiones deliberadamente.
- No se ejecutó `git commit` ni `git push`.

#### Resultado final

La migración quedó completada: instalación nueva con pnpm, lockfile de pnpm, peers sin conflictos, lint limpio, build exitoso y servidor activo en `http://localhost:3000` mientras continúe el proceso informado.

---

### 2026-12-03 — Diagnóstico y recuperación del fondo de estrellas

#### Solicitud

El usuario reporta que el efecto de `Particle.jsx` parece haber desaparecido y pide comprobar si el archivo está fallando o si el componente dejó de utilizarse.

#### Diagnóstico realizado

- `Particle.jsx` sí estaba importado y montado en `pages/_app.js`; no era un componente olvidado.
- La página generaba exactamente una instancia de `<div id="tsparticles"><canvas ...></canvas></div>`.
- Se revisaron las versiones locales de `react-tsparticles` y `tsparticles-slim`, y sus dependencias eran compatibles.
- Una captura inicial en Chrome headless confirmó que no se apreciaban estrellas.
- Se inspeccionó el navegador mediante Chrome DevTools Protocol, sin añadir paquetes al proyecto:
  - `prefers-reduced-motion: reduce` era `true`.
  - `#tsparticles` tenía `display: none` y dimensiones `0 × 0`.
  - El canvas también tenía ancho/alto `0` y no podía leerse su contenido.
  - No había excepciones JavaScript.
- **Causa:** la regla de `style.css` para `prefers-reduced-motion` ocultaba completamente el fondo. Respetar movimiento reducido no debía eliminar el contenido visual; debía detener su animación.

#### Corrección aplicada

- Se eliminó la regla `#tsparticles { display: none; }` del media query de movimiento reducido.
- `Particle.jsx` ahora escucha `window.matchMedia("(prefers-reduced-motion: reduce)")` y responde también a cambios de preferencia en tiempo real.
- La preferencia inicial es conservadora (`true`) y se actualiza en el cliente.
- Con movimiento reducido, se desactivan el desplazamiento y la animación de opacidad, pero las estrellas permanecen dibujadas y visibles como fondo estático.
- Con animación permitida, se mantiene un movimiento sutil y el efecto de parpadeo.
- Se aumentó el tamaño de `1.1` a `1.4`, la opacidad oscura a `0.8` y la clara a `0.55` para mejorar visibilidad sin competir con el contenido.
- Se especificó forma circular y se conservaron el montaje global, el canvas transparente, la densidad y `pointer-events: none`.

#### Archivos modificados

- `src/components/Particle.jsx`.
- `src/styles/style.css`.
- `bitacora.md`.

#### Verificación en navegador real

Se probaron ambos modos mediante emulación de `prefers-reduced-motion`:

| Comprobación | Movimiento reducido | Animación permitida |
| --- | --- | --- |
| Preferencia detectada | `true` | `false` |
| Contenedor | `display: block` | `display: block` |
| Dimensiones del canvas | `1417 × 905` | `1417 × 905` |
| Píxeles no transparentes | 1.519 | 1.482 |
| Alfa máximo | 204 | 204 |
| Errores JavaScript | Ninguno | Ninguno |

- Se guardó y revisó una captura posterior: las estrellas son claramente visibles alrededor del Hero y del contenido, sin taparlo.
- La pestaña de diagnóstico se cerró al finalizar. Los scripts/capturas temporales quedaron fuera del proyecto, en la carpeta aprobada de OpenCode.
- En el segundo lanzamiento del navegador de diagnóstico apareció un aviso de puerto IPv4 ocupado, pero el endpoint CDP quedó disponible por IPv6 y las dos pruebas se ejecutaron correctamente; no afectó a la aplicación.

#### Lint, build y servidor

- `pnpm run lint -- --no-cache`: 0 errores y 0 advertencias.
- Se detuvo temporalmente el servidor del puerto 3000 (PID `844`) antes de compilar.
- `pnpm run build`: compilación y generación de las seis páginas estáticas completadas correctamente.
- Se reinició con `pnpm dev --port 3000`, shell `sh_23e5b3de0001hwlNbpk3T5KDhP`, PID informado `12824` y límite de una hora.
- Se comprobó nuevamente `/` y se abrió `http://localhost:3000` en el navegador predeterminado.
- No se añadieron dependencias, no se ejecutó `git commit` ni `git push`.

---

### 2026-12-03 — Autorización y entrega de los cambios a GitHub

#### Autorización expresa

El usuario pidió explícitamente realizar commit y push de todo el trabajo realizado. Esta autorización se limita a la entrega solicitada y no implica permisos automáticos para operaciones futuras.

#### Revisión previa

- Rama actual: `main`.
- Upstream: `origin/main`.
- Remoto: `https://github.com/cattho/Portfolio.git`.
- `git diff --check`: correcto; solo avisos informativos LF/CRLF en Windows.
- `.pnpm-store` y `node_modules` están correctamente ignorados y no se incluirán.
- El commit incluirá las mejoras de contenido/UX/UI, contacto/footer, SEO/accesibilidad, corrección de partículas, migración a pnpm, documentación y esta bitácora.
- `package-lock.json` se incluirá como eliminado y se añadirán `pnpm-lock.yaml` y `pnpm-workspace.yaml`.
- Mensaje de commit preparado: `feat: mejora integral del portafolio y migra a pnpm`.

#### Operación autorizada

Se ejecutará `git add -A`, se revisarán los archivos preparados, se creará el commit y se hará `git push origin main`. Esta entrada formará parte del commit de entrega; el hash y la referencia remota quedarán verificables en el historial de Git una vez completada la operación.

---

### 2026-12-03 — Cierre de la jornada

- El usuario pidió detener el servidor y cerrar el trabajo del portafolio por hoy.
- Se localizó el proceso Next.js del proyecto en el puerto 3000, PID `10236`.
- La primera regla de seguridad no lo detuvo porque su línea de comando mostraba `next/dist/server/lib/start-server.js` y no el texto `dev` esperado. Se verificó que la ruta pertenecía exactamente a este proyecto y se detuvo con una comprobación corregida.
- Se confirmó que el puerto 3000 quedó libre.
- El código y la documentación hasta la entrega anterior permanecen publicados en `origin/main`, commit `aeb7867`.
- Esta nota de cierre es posterior a ese commit y queda únicamente como cambio local de documentación para una futura entrega autorizada.
- No se ejecutó ningún commit ni push adicional. Jornada cerrada.

---

## Plantilla para nuevas entradas

### AAAA-MM-DD — Título de la jornada

**Objetivo**

- Describir qué se quiere conseguir.

**Acciones realizadas**

- Enumerar acciones concretas.

**Archivos modificados**

- `ruta/del/archivo`: explicación breve del cambio.

**Verificación**

- Comandos ejecutados, rutas revisadas y resultados observados.

**Decisiones y problemas**

- Decisiones tomadas, errores encontrados y cómo se resolvieron.

**Pendientes**

- [ ] Próxima acción pendiente.
