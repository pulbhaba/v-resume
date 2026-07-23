import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import ViteYaml from '@modyfi/vite-plugin-yaml'
import fs from 'node:fs'
import path from 'node:path'

const dataFallbackPlugin = () => {
  return {
    name: 'data-fallback',
    enforce: 'pre',
    resolveId(source) {
      if (source.startsWith('@data/')) {
        const dataDir = fileURLToPath(new URL('./data', import.meta.url))
        const exampleDir = fileURLToPath(new URL('./example-data', import.meta.url))
        const fileName = source.replace('@data/', '')
        const filePath = path.resolve(dataDir, fileName)

        if (!fs.existsSync(filePath)) {
          this.addWatchFile(filePath)
          const examplePath = path.resolve(exampleDir, fileName)
          
          if (fs.existsSync(examplePath)) {
            return examplePath
          }
        }
        return filePath
      }
      return null
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    dataFallbackPlugin(),
    vue(),
    vueDevTools(),
    tailwindcss(),
    ViteYaml()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
