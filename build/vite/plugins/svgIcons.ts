/**
 * @name ConfigSvgIconsPlugin
 * @description 加载SVG文件，自动引入
 */

import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'node:path'
import process from 'node:process'

export function ConfigSvgIconsPlugin(isBuild: boolean) {
  return createSvgIconsPlugin({
    // 指定需要缓存的图标文件夹
    iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
    // 指定symbolId格式
    symbolId: 'icon-[dir]-[name]',
    svgoOptions: isBuild,
  })
}
