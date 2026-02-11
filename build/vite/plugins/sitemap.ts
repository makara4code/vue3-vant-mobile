/**
 * @name ConfigSitemapPlugin
 * @description Sitemap generator plugin
 */

import Sitemap from 'vite-plugin-sitemap'

export function ConfigSitemapPlugin(env: ViteEnv) {
  return Sitemap({
    outDir: env.VITE_APP_OUT_DIR || 'dist',
  })
}
