import { spawn } from 'node:child_process'

const ROOT_DIR = '/home/diba/Desktop/event-web'
const API_PORT = process.env.API_PORT || '3002'
const WEB_PORT = process.env.WEB_PORT || '3008'

async function isApiUp() {
  try {
    const res = await fetch(`http://127.0.0.1:${API_PORT}/api/health`, { method: 'GET' })
    return res.ok
  } catch {
    return false
  }
}

async function ensureApi() {
  const up = await isApiUp()
  if (up) {
    console.log(`api server already running on :${API_PORT}`)
    return
  }

  console.log(`starting api server on :${API_PORT} ...`)
  const child = spawn('node', ['api/index.js'], {
    cwd: ROOT_DIR,
    detached: true,
    stdio: 'ignore',
    shell: true,
    env: { ...process.env, PORT: API_PORT }
  })
  child.unref()

  // Wait for it to be up
  for (let i = 0; i < 10; i++) {
    if (await isApiUp()) return
    await new Promise(r => setTimeout(r, 500))
  }
  console.log('warning: api server may not be up')
}

async function run() {
  await ensureApi()

  const vite = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', WEB_PORT], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    shell: true
  })

  vite.on('exit', (code) => process.exit(code ?? 0))
}

run()
