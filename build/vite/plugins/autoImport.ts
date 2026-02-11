/**
 * @name ConfigAutoImportPlugin
 * @description Auto import APIs
 */

import AutoImport from 'unplugin-auto-import/vite'
import { VantResolver } from '@vant/auto-import-resolver'
import { VueRouterAutoImports } from 'vue-router/unplugin'
import { unheadVueComposablesImports } from '@unhead/vue'

export function ConfigAutoImportPlugin() {
  return AutoImport({
    include: [
      /\.[tj]sx?$/,
      /\.vue$/,
      /\.vue\?vue/,
    ],
    imports: [
      'vue',
      '@vueuse/core',
      VueRouterAutoImports,
      {
        'vue-router/auto': ['useLink'],
        '@/utils/i18n': ['i18n', 'locale'],
        'vue-i18n': ['useI18n'],
      },
      unheadVueComposablesImports,
    ],
    dts: 'src/types/auto-imports.d.ts',
    dirs: [
      'src/composables',
    ],
    resolvers: [VantResolver()],
    eslintrc: {
      enabled: false,
    },
  })
}
