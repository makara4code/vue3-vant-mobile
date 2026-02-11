/**
 * @name ConfigLegacyPlugin
 * @description Legacy browser support
 */

import legacy from '@vitejs/plugin-legacy'

export function ConfigLegacyPlugin() {
  return legacy({
    targets: ['defaults', 'not IE 11'],
  })
}
