import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://tudominio.com',
  integrations: [
    tailwind({
      // Usamos estilos globales propios en src/styles/global.css
      applyBaseStyles: false,
    }),
  ],
});
