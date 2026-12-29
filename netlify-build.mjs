import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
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
if (VITE_VENDOR_PANEL_URL?.trim()) {
  execFileSync(process.execPath, [npm, 'run', 'build:landing'], { stdio: 'inherit' })
  process.exit(0)
}

const panel = mkdtempSync(join(tmpdir(), 'instachat-panel-'))
const sshDir = mkdtempSync(join(tmpdir(), 'instachat-ssh-'))
function run(command, args, cwd = panel, env = process.env) {
  execFileSync(command, args, { cwd, env, stdio: 'inherit' })
}

try {
  const response = await fetch('https://api.github.com/meta', {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!response.ok)
    throw new Error(`Could not retrieve GitHub SSH host keys: ${response.status}`)
  const { ssh_keys: sshKeys } = await response.json()
  if (!Array.isArray(sshKeys) || sshKeys.length === 0)
    throw new Error('GitHub did not provide any SSH host keys.')
  const knownHosts = join(sshDir, 'known_hosts')
  writeFileSync(
    knownHosts,
    sshKeys.map((key) => `github.com ${key}`).join('\n') + '\n',
    { mode: 0o600 },
  )

  const sshKey = process.env.SSH_PRIVATE_KEY?.trim()
  if (process.env.NETLIFY === 'true' && !sshKey)
    throw new Error(
      'Set SSH_PRIVATE_KEY in Netlify to a read-only deploy key for the Vendor Panel repository.',
    )
  const sshArgs = [
    '-o',
    'BatchMode=yes',
    '-o',
    'StrictHostKeyChecking=yes',
    '-o',
    `UserKnownHostsFile=${knownHosts}`,
  ]
  if (sshKey) {
    const privateKey = join(sshDir, 'id_ed25519')
    writeFileSync(privateKey, `${sshKey}\n`, { mode: 0o600 })
    sshArgs.push('-i', privateKey, '-o', 'IdentitiesOnly=yes')
  }
  const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`
  const gitEnv = {
    ...process.env,
    GIT_SSH_COMMAND: `ssh ${sshArgs.map(quote).join(' ')}`,
  }

  run('git', ['init', '--quiet'])
  run(
    'git',
    ['fetch', '--depth=1', '--no-tags', repo, VENDOR_COMMIT],
    panel,
    gitEnv,
  )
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
  rmSync(sshDir, { recursive: true, force: true })
}
