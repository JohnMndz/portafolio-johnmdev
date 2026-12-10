# AGENTS.md

**Portafolio personal de John Mendoza**: landing de una sola vista, oscura y estática.
SvelteKit 2 + Svelte 5 (runes) + TypeScript + Tailwind v4, prerenderizada con
`adapter-static` y servida con nginx (Docker). Estructura y comandos: [README.md](README.md).

## Reglas

1. **Contenido separado de la presentación**: para cambiar el CV se editan solo los archivos
   de `src/lib/data/`, nunca los componentes.
2. **Componentes**: primitivos reutilizables en `src/lib/components/ui/`, layout en
   `layout/`, una sección por bloque en `secciones/`. Los tokens del tema (`@theme`) y las
   utilidades propias van en `src/routes/layout.css`.
3. La configuración de SvelteKit vive inline en `vite.config.ts`; **no hay `svelte.config.js`**.
4. **No commitees ni hagas push** salvo petición explícita.

## Diseño

- **Nivel tope, por defecto:** moderno, pulido y memorable, a la altura de portafolios y
  landings líderes (Linear, Vercel, Stripe). Nada genérico ni con cara de plantilla o de IA.
  Tipografía: Geist, Geist Mono e Instrument Serif (`@fontsource`).
- **La fluidez es requisito.** Las animaciones no pueden verse "lagueadas": solo `transform`
  y `opacity`, nada de animar `filter`/`blur`/`box-shadow` grandes ni sombras sobre áreas
  extensas, `will-change` solo mientras anima, y respetar `prefers-reduced-motion`. Ante la
  duda, menos efectos y más suaves.
- Mobile-first: impecable de 320px a pantallas anchas.

## Verificación

- `npm run check` (svelte-check) y `npm run lint` sin errores; `npm run build` debe generar
  `build/`.
- Cambios visuales: abrir `npm run dev` (http://localhost:3000) en el navegador y revisar
  escritorio y ~375px, incluido el scroll completo con las animaciones.
