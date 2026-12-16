import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://jcmembrilla.github.io',
  base: '/Portfolio-Viajero',
  integrations: [
    tailwind({
      // Usamos estilos globales propios en src/styles/global.css
      applyBaseStyles: false,
    }),
  ],
});
