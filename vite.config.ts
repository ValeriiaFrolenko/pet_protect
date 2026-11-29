import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Латинські підмножини шрифтів, які потрібні для першого екрана.
const PRELOADED_FONTS = /(inter-latin-wght|barlow-condensed-latin-(700|800))-normal-[\w-]+\.woff2$/

/**
 * Додає в HTML preload-посилання на шрифти. Без них SPA запитує шрифти лише після того, як React
 * відрендерить текст, і їх завантаження зміщує макет. Імена файлів містять хеш, тому посилання
 * створюються під час збірки.
 */
function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler: (_html, { bundle }) =>
        Object.keys(bundle ?? {})
          .filter((file) => PRELOADED_FONTS.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
            injectTo: 'head',
          })),
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadFonts()],
})
