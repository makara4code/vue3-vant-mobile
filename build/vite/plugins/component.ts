/**
 * @name ConfigAutoComponentsPlugin
 * @description Auto import components
 */

import Components from 'unplugin-vue-components/vite'
import { VantResolver } from '@vant/auto-import-resolver'

export function ConfigAutoComponentsPlugin() {
  return Components({
    extensions: ['vue'],
    resolvers: [VantResolver()],
    include: [/\.vue$/, /\.vue\?vue/],
    dts: 'src/types/components.d.ts',
  })
}
