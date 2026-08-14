import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

/**
 * base для GitHub Pages вычисляется автоматически.
 *
 *  - локально (dev / preview)            -> '/'
 *  - CI, репозиторий user/repo-name      -> '/repo-name/'
 *  - CI, репозиторий user/user.github.io -> '/'
 *
 * Руками ничего править не нужно: GITHUB_REPOSITORY подставляют сами Actions.
 * Если сайт живёт на своём домене (CNAME) — выставьте BASE_PATH=/ в workflow.
 */
function resolveBase() {
  if (process.env.BASE_PATH) return process.env.BASE_PATH
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
  if (!repo) return '/'
  if (repo.endsWith('.github.io')) return '/'
  return `/${repo}/`
}

export default defineConfig({
  base: resolveBase(),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    // Ассеты лендинга маленькие — inline'им иконки, чтобы убрать лишние запросы.
    assetsInlineLimit: 4096,
    // Vite 8 собирает на rolldown; ручное разбиение чанков лендингу не нужно —
    // одна страница, один бандл, меньше запросов.
    target: 'es2022',
  },
})
