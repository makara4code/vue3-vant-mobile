/**
 * @name ConfigMockPlugin
 * @description 引入mockjs，本地模拟接口
 */

import { viteMockServe } from 'vite-plugin-mock'

export function ConfigMockPlugin(isBuild: boolean) {
  return viteMockServe({
    ignore: /^_/,
    mockPath: 'mock',
    enable: !isBuild,
    logger: !isBuild,
  })
}
