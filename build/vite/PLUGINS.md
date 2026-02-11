# Vite Plugins System

This project uses a modular plugin architecture for better organization and maintainability.

## 📁 Structure

```
build/vite/
├── index.ts              # Main entry - delegates to modular system
├── types.d.ts            # TypeScript definitions for ViteEnv
└── plugins/
    ├── index.ts          # Plugin orchestrator
    ├── router.ts         # Vue Router (file-based routing)
    ├── component.ts      # Auto-import components
    ├── autoImport.ts     # Auto-import APIs
    ├── i18n.ts           # Vue I18n
    ├── sitemap.ts        # Sitemap generator
    ├── legacy.ts         # Legacy browser support
    ├── unocss.ts         # UnoCSS atomic CSS
    ├── pwa.ts            # Progressive Web App
    ├── mock.ts           # Mock data server
    ├── compress.ts       # Gzip compression
    ├── imagemin.ts       # Image optimization
    ├── eruda.ts          # Mobile debugging
    ├── visualizer.ts     # Bundle analyzer
    ├── ssl.ts            # HTTPS certificate
    ├── qrcode.ts         # Dev QR code
    ├── progress.ts       # Build progress
    └── restart.ts        # Auto-restart on config change
```

## 🔧 How It Works

### 1. Main Entry Point (`build/vite/index.ts`)

```typescript
export function createVitePlugins(mode: string) {
  const env = loadEnv(mode, process.cwd())
  const viteEnv = wrapperEnv(env) // Convert to ViteEnv type
  const isBuild = mode === 'production'

  return createModularPlugins(viteEnv, isBuild)
}
```

### 2. Plugin Orchestrator (`build/vite/plugins/index.ts`)

Manages all plugins based on environment variables:

```typescript
export function createVitePlugins(env: ViteEnv, isBuild: boolean) {
  // Core plugins (always loaded)
  const vitePlugins = [
    ConfigRouterPlugin(),
    vue(),
    ConfigSitemapPlugin(env),
    ConfigAutoComponentsPlugin(),
    ConfigAutoImportPlugin(),
    ConfigI18nPlugin(),
    ConfigLegacyPlugin(),
    ConfigUnocssPlugin(),
    ConfigRestartPlugin(),
    ConfigProgressPlugin(),
  ]

  // Conditional plugins (based on env vars)
  if (VITE_USE_MOCK)
    vitePlugins.push(ConfigMockPlugin(isBuild))
  if (VITE_USE_ERUDA)
    vitePlugins.push(ConfigErudaPlugin())
  if (VITE_USE_PWA)
    vitePlugins.push(ConfigPwaPlugin())
  // ... etc

  return vitePlugins
}
```

## 🎛️ Environment Variables

Control plugins via `.env` files:

### Development (`.env.development`)

```env
VITE_USE_MOCK=true        # Enable mock server
VITE_USE_ERUDA=true       # Enable mobile debugger
VITE_USE_COMPRESS=false   # Disable compression
VITE_USE_REPORT=false     # Disable bundle analyzer
VITE_USE_HTTPS=false      # Disable HTTPS
VITE_USE_PWA=true         # Enable PWA
```

### Production (`.env.production`)

```env
VITE_USE_MOCK=false       # Disable mock server
VITE_USE_ERUDA=false      # Disable mobile debugger
VITE_USE_COMPRESS=true    # Enable compression
VITE_USE_REPORT=true      # Enable bundle analyzer
VITE_USE_HTTPS=false      # Disable HTTPS
VITE_USE_PWA=true         # Enable PWA
```

## 📝 Adding New Plugins

### Step 1: Create Plugin File

Create `build/vite/plugins/myPlugin.ts`:

```typescript
/**
 * @name ConfigMyPlugin
 * @description My custom plugin
 */

import myPlugin from 'vite-plugin-my-plugin'

export function ConfigMyPlugin(options?: any) {
  return myPlugin({
    // configuration
  })
}
```

### Step 2: Register in Index

Edit `build/vite/plugins/index.ts`:

```typescript
// Import
import { ConfigMyPlugin } from './myPlugin'

// Add to plugins array
export function createVitePlugins(env: ViteEnv, isBuild: boolean) {
  const vitePlugins = [
    // ... other plugins
    ConfigMyPlugin(),
  ]

  // Or conditionally:
  if (env.VITE_USE_MY_PLUGIN) {
    vitePlugins.push(ConfigMyPlugin())
  }
}
```

### Step 3: Add Environment Variable (if conditional)

Update `build/vite/types.d.ts`:

```typescript
declare interface ViteEnv {
  // ... existing
  VITE_USE_MY_PLUGIN: boolean
}
```

Add to `.env` files:

```env
VITE_USE_MY_PLUGIN=true
```

## 🔍 Plugin Loading Order

1. **Router** - Must be first for file-based routing
2. **Vue** - Core framework
3. **Sitemap** - Generates sitemap.xml
4. **Components** - Auto-import components
5. **AutoImport** - Auto-import APIs
6. **I18n** - Internationalization
7. **Legacy** - Browser polyfills
8. **UnoCSS** - Atomic CSS
9. **Restart** - Config file watcher
10. **Progress** - Build progress bar
11. **Mock** (conditional) - Mock data
12. **Eruda** (conditional) - Mobile debugger
13. **PWA** (conditional) - Service worker
14. **Compress** (build only) - Gzip compression
15. **Imagemin** (build only) - Image optimization
16. **Visualizer** (conditional) - Bundle analysis
17. **QRcode** (dev only) - Dev server QR code

## 📊 Benefits

✅ **Modular** - Each plugin in its own file
✅ **Configurable** - Control via environment variables
✅ **Type-safe** - Full TypeScript support
✅ **Maintainable** - Easy to add/remove plugins
✅ **Environment-aware** - Different configs for dev/prod
✅ **Clean** - No bloated configuration files

## 🚀 Usage

The system works automatically. Just run:

```bash
# Development
pnpm dev

# Production build
pnpm build:pro
```

The appropriate plugins will be loaded based on your environment.
