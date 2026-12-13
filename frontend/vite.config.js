import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Configuración de Vite para el backoffice.
// - En desarrollo, /api se redirige a Rails (puerto 3000).
// - En producción, el build se copia a public/backoffice de Rails.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // En desarrollo se sirve en la raíz; en producción bajo /backoffice/.
  base: command === 'build' ? '/backoffice/' : '/',
  build: {
    outDir: '../public/backoffice',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5 todavía usa @import; silenciamos el aviso de deprecación.
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'mixed-decls'],
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
  },
}))
