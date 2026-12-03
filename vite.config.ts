import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    watch: {
      /* `.claude/` guarda skills e configuração do Claude Code, não
         código do site. Observar essa árvore derruba o dev server com
         EBUSY no Windows, porque os arquivos ficam travados por outro
         processo — e uma mudança lá nunca precisa recarregar a página. */
      ignored: ['**/.claude/**', '**/Imagens/**'],
    },
  },
  build: {
    target: 'es2020',
    cssMinify: 'lightningcss',
    rollupOptions: {
      output: {
        // Separa as libs que quase nunca mudam do código do site,
        // para que o cache do navegador sobreviva aos deploys.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
