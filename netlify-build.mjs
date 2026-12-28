import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const repo = 'git@github.com:Github-codes24/instachat-user-panel.git'
const npm = process.env.npm_execpath
// Preserve local builds from a prebuilt panel, even without GitHub access.
if (process.argv.includes('--default') && process.env.NETLIFY !== 'true') {
  execFileSync(process.execPath, [npm, 'run', 'build:landing'], { stdio: 'inherit' })
  process.exit(0)
}
const {
  VENDOR_COMMIT = '17638477ab4bd1b2b6bd55fd6be90b7c02c5fe90',
  VITE_API_BASE_URL,
  VITE_VENDOR_PANEL_URL,
} = process.env
if (!/^[a-f0-9]{40}$/.test(VENDOR_COMMIT ?? ''))
  throw new Error('Set VENDOR_COMMIT to the full reviewed Vendor Panel commit SHA.')
if (!VITE_API_BASE_URL?.trim())
  throw new Error('Set VITE_API_BASE_URL for both apps.')
if (VITE_VENDOR_PANEL_URL?.trim())
  throw new Error('Unset VITE_VENDOR_PANEL_URL for same-origin sessions.')

const panel = mkdtempSync(join(tmpdir(), 'instachat-panel-'))
function run(command, args, cwd = panel, env = process.env) {
  execFileSync(command, args, { cwd, env, stdio: 'inherit' })
}

try {
  run('git', ['init', '--quiet'])
  run('git', ['fetch', '--depth=1', '--no-tags', repo, VENDOR_COMMIT])
  run('git', ['checkout', '--detach', VENDOR_COMMIT])
  run(process.execPath, [npm, 'ci', '--include=dev'])
  run(process.execPath, [npm, 'run', 'build'])

  const dist = join(panel, 'dist')
  if (!existsSync(join(dist, 'index.html')))
    throw new Error('Vendor Panel build did not produce dist/index.html.')
  run(process.execPath, [npm, 'run', 'build:landing'], process.cwd(), {
    ...process.env,
    VITE_VENDOR_PANEL_URL: '',
    VENDOR_DIST: dist,
  })
  for (const file of ['index.html', 'panel.html', '_redirects']) {
    if (!existsSync(join('dist', file))) throw new Error('Missing dist/' + file)
  }
} finally {
  rmSync(panel, { recursive: true, force: true })
}
