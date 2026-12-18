# Mi Portafolio

Portafolio profesional de Sebastian Giraldo: proyectos, habilidades, currículum y medios de contacto.

## 🚀 Tecnologías

- React y Next.js.
- React Bootstrap y CSS.
- Typewriter Effect y tsParticles.
- **pnpm** como gestor de paquetes.

## ✅ Requisitos

- Node.js 18.17 o superior.
- pnpm 12.6.0, versión declarada en `package.json`.

## 🛠️ Ejecutar el proyecto localmente

1. Clona el repositorio y entra en el directorio:

   ```bash
   git clone <URL-del-repositorio>
   cd portafolio
   ```

2. Instala las dependencias:

   ```bash
   pnpm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev --port 3000
   ```

4. Abre [http://localhost:3000](http://localhost:3000).

Usa siempre pnpm y conserva `pnpm-lock.yaml` para que todas las instalaciones reproduzcan las mismas dependencias.

## 📜 Comandos disponibles

```bash
pnpm dev --port 3000   # Desarrollo
pnpm lint              # Análisis estático
pnpm build             # Build de producción
pnpm start --port 3000 # Servir el build de producción
```

## 🌐 Idiomas

El portafolio está disponible en español e inglés:

- Español: `/`, `/about`, `/projects` y `/resume`.
- Inglés: `/en`, `/en/about`, `/en/projects` y `/en/resume`.

El selector de la navegación cambia el idioma sin abandonar la página actual. Los textos se mantienen en `src/locales/es.json` y `src/locales/en.json`; el currículum y el manifest también se seleccionan según el idioma.

Para generar URLs absolutas en `canonical`, `og:url` y `hreflang`, copia `.env.example` como `.env.local` y reemplaza el valor de `NEXT_PUBLIC_SITE_URL` por el dominio público del portafolio, sin barra al final. Configura la misma variable en el entorno de despliegue.
