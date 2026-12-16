import {spawn} from 'node:child_process'

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const children = []
let stopping = false

function start(label, args, env = {}) {
  const child = spawn(npm, args, {
    cwd: process.cwd(),
    env: {...process.env, ...env},
    stdio: 'inherit',
  })

  children.push(child)
  child.on('exit', (code, signal) => {
    if (stopping) return

    stopping = true
    console.error(`\n${label} stopped (${signal ?? `exit ${code}`}); stopping local preview.`)
    for (const runningChild of children) {
      if (runningChild !== child && runningChild.exitCode === null) {
        runningChild.kill('SIGTERM')
      }
    }
    process.exitCode = code ?? 1
  })
}

function stop(signal) {
  if (stopping) return

  stopping = true
  for (const child of children) {
    if (child.exitCode === null) child.kill(signal)
  }
}

process.on('SIGINT', () => stop('SIGINT'))
process.on('SIGTERM', () => stop('SIGTERM'))

console.log('Starting the local website at http://localhost:4321')
console.log('Starting Sanity Studio at http://localhost:3333\n')

start('Astro', ['run', 'dev'], {SANITY_PREVIEW_BUILD: 'true'})
start('Sanity Studio', ['--prefix', 'studio', 'run', 'dev'])
