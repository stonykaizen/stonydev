import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    build: {
      rollupOptions: {
        // Sitio multipágina: la home y una página real por servicio (mejor para SEO y anuncios).
        input: {
          main: resolve(__dirname, 'index.html'),
          software: resolve(__dirname, 'desarrollo-de-software/index.html'),
          web: resolve(__dirname, 'paginas-web/index.html'),
          branding: resolve(__dirname, 'branding/index.html'),
          redes: resolve(__dirname, 'redes-sociales/index.html'),
          publicidad: resolve(__dirname, 'publicidad/index.html'),
          posadas: resolve(__dirname, 'posadas/index.html'),
          posadasWeb: resolve(__dirname, 'posadas/web/index.html'),
          posadasRedes: resolve(__dirname, 'posadas/redes/index.html'),
          posadasAnuncios: resolve(__dirname, 'posadas/anuncios/index.html'),
        },
        output: {
          // Vendors estables en chunks propios: mejor caché entre deploys.
          manualChunks: {
            react: ['react', 'react-dom', 'react-dom/client'],
            gsap: ['gsap', '@gsap/react'],
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
