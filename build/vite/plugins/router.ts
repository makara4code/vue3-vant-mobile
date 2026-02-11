/**
 * @name ConfigRouterPlugin
 * @description Vue Router with file-based routing
 */

import VueRouter from 'vue-router/vite'

export function ConfigRouterPlugin() {
  return VueRouter({
    extensions: ['.vue'],
    routesFolder: 'src/pages',
    dts: 'src/types/route-map.d.ts',
  })
}
