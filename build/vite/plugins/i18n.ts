/**
 * @name ConfigI18nPlugin
 * @description Vue I18n plugin configuration
 */

import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'

export function ConfigI18nPlugin() {
  return VueI18nPlugin({
    // locale messages resource pre-compile option
    include: resolve(dirname(fileURLToPath(import.meta.url)), '../../../src/locales/**'),
  })
}
