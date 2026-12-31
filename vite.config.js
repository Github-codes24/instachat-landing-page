import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

// Both SPAs use root-relative paths. Keep / and its hash sections for marketing.
// Serve the existing panel for history routes under the same storage origin.
function panelRoutes(server) {
  server.middlewares.use((req, res, next) => {
    const path = req.url.split('?')[0]
    if (
      path !== '/' &&
      path !== '/terms-of-service' &&
      path !== '/privacy-policy' &&
      !path.includes('.') &&
      req.headers.accept?.includes('text/html')
    ) {
      req.url = '/panel.html'
    }
    next()
  })
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // A separately hosted panel supplies its own assets and history fallback.
  if (env.VITE_VENDOR_PANEL_URL?.trim()) return { plugins: [react()] }

  const dir = resolve(
    env.VENDOR_DIST || '../../userpanel/instachat-user-panel/dist',
  )
  const files = new Map()
  function collect(folder = '') {
    for (const entry of readdirSync(join(dir, folder), {
      withFileTypes: true,
    })) {
      const name = folder + entry.name
      if (entry.isDirectory()) collect(name + '/')
      else if (
        entry.isFile() &&
        !entry.name.startsWith('.') &&
        name !== '_redirects'
      ) {
        files.set(name === 'index.html' ? 'panel.html' : name, join(dir, name))
      }
    }
  }
  if (existsSync(join(dir, 'index.html'))) collect()
  else if (env.VENDOR_DIST)
    throw new Error(
      'Build the Vendor Panel and set VENDOR_DIST to its dist directory.',
    )
  else return { plugins: [react()] }

  return {
    plugins: [
      react(),
      {
        name: 'vendor-panel',
        configureServer(server) {
          panelRoutes(server)
          server.middlewares.use((req, res, next) => {
            const name = req.url.split('?')[0].slice(1)
            // The panel can be rebuilt while this dev server is running.
            // Its HTML and hashed bundles must come from the same build.
            if (name === 'panel.html' || (name.startsWith('assets/') && !files.has(name))) {
              files.clear()
              collect()
            }
            const file = files.get(name)
            if (!file || !existsSync(file)) return next()
            const types = {
              html: 'text/html',
              js: 'text/javascript',
              css: 'text/css',
              svg: 'image/svg+xml',
              jpeg: 'image/jpeg',
            }
            res.setHeader(
              'Content-Type',
              types[file.split('.').pop()] || 'application/octet-stream',
            )
            res.end(readFileSync(file))
          })
        },
        configurePreviewServer: panelRoutes,
        generateBundle() {
          for (const [fileName, file] of files) {
            this.emitFile({
              type: 'asset',
              fileName,
              source: readFileSync(file),
            })
          }
        },
      },
    ],
  }
})
