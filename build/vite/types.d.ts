/**
 * @name ViteEnv
 * @description Environment variables type definition
 */
declare interface ViteEnv {
  VITE_APP_PUBLIC_PATH: string
  VITE_APP_OUT_DIR: string
  VITE_APP_API_BASE_URL: string
  VITE_APP_PREVIEW: boolean
  VITE_USE_MOCK: boolean
  VITE_USE_ERUDA: boolean
  VITE_USE_COMPRESS: boolean
  VITE_USE_REPORT: boolean
  VITE_USE_HTTPS: boolean
  VITE_USE_PWA: boolean
}

declare interface ImportMetaEnv extends ViteEnv {
  readonly MODE: string
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv
}
