import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isVitest = process.env.VITEST === 'true'

  return {
    envDir: isVitest ? './env/test' : process.cwd(),
    plugins: [react()],
    server: {
      hmr: {
        overlay: true
      }
    },
    css: {
      devSourcemap: true
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/setupTests.js',
      css: true,
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html'],
        exclude: [
          'node_modules/',
          'src/setupTests.js',
        ]
      }
    }
  }
})
