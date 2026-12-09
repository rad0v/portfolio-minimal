import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// Update `site` to the real production URL once the domain is known.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://marshal-aryan.vercel.app',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
})
