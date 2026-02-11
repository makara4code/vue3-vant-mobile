/**
 * @name createVitePlugins
 * @description Modular Vite plugins configuration
 */

import type { PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import { ConfigRouterPlugin } from './router'
import { ConfigSitemapPlugin } from './sitemap'
import { ConfigAutoComponentsPlugin } from './component'
import { ConfigAutoImportPlugin } from './autoImport'
import { ConfigI18nPlugin } from './i18n'
import { ConfigLegacyPlugin } from './legacy'
import { ConfigUnocssPlugin } from './unocss'
import { ConfigMockPlugin } from './mock'
import { ConfigCompressPlugin } from './compress'
import { ConfigRestartPlugin } from './restart'
import { ConfigProgressPlugin } from './progress'
import { ConfigErudaPlugin } from './eruda'
import { ConfigImageminPlugin } from './imagemin'
import { ConfigVisualizerPlugin } from './visualizer'
import { ConfigSslPlugin } from './ssl'
import { ConfigQrcodePlugin } from './qrcode'
import { ConfigPwaPlugin } from './pwa'

export function createVitePlugins(env: ViteEnv, isBuild: boolean) {
  const { VITE_USE_MOCK, VITE_USE_ERUDA, VITE_USE_COMPRESS, VITE_USE_REPORT, VITE_USE_HTTPS, VITE_USE_PWA } = env

  const vitePlugins: (PluginOption | PluginOption[])[] = [
    // Vue Router - file-based routing
    ConfigRouterPlugin(),

    // Vue support
    vue(),

    // Sitemap generator
    ConfigSitemapPlugin(env),

    // Auto import components
    ConfigAutoComponentsPlugin(),

    // Auto import APIs
    ConfigAutoImportPlugin(),

    // Vue I18n
    ConfigI18nPlugin(),

    // Legacy browser support
    ConfigLegacyPlugin(),

    // UnoCSS atomic CSS
    ConfigUnocssPlugin(),

    // Restart on config change
    ConfigRestartPlugin(),

    // Build progress bar
    ConfigProgressPlugin(),
  ]

  // eruda调试工具
  if (VITE_USE_ERUDA) {
    vitePlugins.push(ConfigErudaPlugin())
  }

  // 打包分析工具
  if (VITE_USE_REPORT) {
    vitePlugins.push(ConfigVisualizerPlugin())
  }

  // 数据 mock
  if (VITE_USE_MOCK) {
    vitePlugins.push(ConfigMockPlugin(isBuild))
  }

  if (VITE_USE_HTTPS) {
    // 引入模拟 SSl 证书
    vitePlugins.push(ConfigSslPlugin())
  }

  if (VITE_USE_PWA) {
    vitePlugins.push(ConfigPwaPlugin())
  }

  if (isBuild) {
    // 开启.gz压缩
    if (VITE_USE_COMPRESS) {
      vitePlugins.push(ConfigCompressPlugin())
      // 图片压缩
      vitePlugins.push(ConfigImageminPlugin())
    }
  }

  if (!isBuild) {
    // 开启二维码插件
    vitePlugins.push(ConfigQrcodePlugin())
  }

  return vitePlugins
}
