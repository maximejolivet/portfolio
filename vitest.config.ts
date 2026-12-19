import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'node',
    include: ['test/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['lcov', 'text'],
      reportsDirectory: 'coverage',
    },
  },
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('.', import.meta.url)),
      '#app': fileURLToPath(new URL('./test/stubs/nuxt-app.ts', import.meta.url)),
      '#components': fileURLToPath(new URL('./test/components/nuxt-components.ts', import.meta.url)),
    },
  },
})
