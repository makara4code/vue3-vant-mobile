import { loadEnv } from 'vite'
import process from 'node:process'
import { createVitePlugins as createModularPlugins } from './plugins'

/**
 * Convert raw env to ViteEnv type
 */
function wrapperEnv(envConf: Record<string, string>): ViteEnv {
  const ret: Record<string, any> = {}

  for (const key in envConf) {
    let val: string | boolean = envConf[key]

    // Convert string 'true'/'false' to boolean
    if (val === 'true' || val === 'false') {
      val = val === 'true'
    }

    ret[key] = val
  }

  return ret as ViteEnv
}

/**
 * @name createVitePlugins
 * @description Main plugin configuration - uses modular plugin system
 */
export function createVitePlugins(mode: string) {
  const env = loadEnv(mode, process.cwd())
  const viteEnv = wrapperEnv(env)
  const isBuild = mode === 'production'

  // Use the modular plugin system from ./plugins/index.ts
  return createModularPlugins(viteEnv, isBuild)
}
