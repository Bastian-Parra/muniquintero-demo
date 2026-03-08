# Muni Frontend

Frontend en React + Vite.

## Modo portafolio (demo sin backend)

Este proyecto soporta un modo demo para publicar en Vercel sin conectar APIs internas.

1. Copia `.env.example` a `.env`.
2. Verifica que `VITE_PORTFOLIO_DEMO=true`.
3. Ejecuta local:
   - `pnpm install`
   - `pnpm dev`

Con `VITE_PORTFOLIO_DEMO=true`, la ruta `/` muestra una vista con datos simulados.

## Deploy demo en Vercel

1. Sube el repo a GitHub.
2. Importa el proyecto en Vercel.
3. Variables de entorno recomendadas:
   - `VITE_PORTFOLIO_DEMO=true`
   - `VITE_API_URL=https://api.example.com`
4. Build command: `pnpm build`
5. Output directory: `dist`

El archivo `vercel.json` ya incluye rewrite a `index.html` para rutas SPA.
