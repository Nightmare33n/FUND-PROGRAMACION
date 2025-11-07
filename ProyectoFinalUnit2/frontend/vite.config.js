import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/postcss'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },

  // Configurar el output para que vaya a src/main/resources/webapp
  build: {
    outDir: path.resolve(__dirname, '../src/main/resources/webapp'),
    emptyOutDir: true,

    // Optimizaciones para JavaFX WebView
    minify: 'esbuild',
    sourcemap: false,

    // Configuración para JavaFX WebView
    rollupOptions: {
      output: {
        // NO usar hash en los nombres para facilitar carga desde JAR
        assetFileNames: '[name][extname]',
        chunkFileNames: '[name].js',
        entryFileNames: 'index.js',
        // Formato IIFE es mejor para JavaFX WebView
        format: 'iife',
        inlineDynamicImports: true,
      }
    }
  },

  // Base path absoluta para cargar desde el JAR
  base: '/',
})
