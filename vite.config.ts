import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const DEFAULT_GOOGLE_TAG_ID = 'GTM-PWBH3VCF'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const googleTagId = env.VITE_GOOGLE_TAG_ID || DEFAULT_GOOGLE_TAG_ID

  return {
    plugins: [
      react(),
      {
        name: 'google-tag-id',
        transformIndexHtml(html) {
          return html.replaceAll('%GOOGLE_TAG_ID%', googleTagId)
        },
      },
    ],
    server: {
      port: 5173,
      host: true
    }
  }
})
