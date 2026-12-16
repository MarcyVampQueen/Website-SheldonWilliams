import {spawnSync} from 'node:child_process'

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const message = args.filter((arg) => arg !== '--dry-run').join(' ').trim()

const plan = [
  'Validate the Astro site and production build',
  'Validate the Sanity Studio',
  'Deploy the Sanity schema and Studio',
  'Commit the staged changes',
  'Push master to origin and trigger the Cloudflare deployment',
]

function output(command, commandArgs, options = {}) {
  const result = spawnSync(command, commandArgs, {
    cwd: process.cwd(),
    encoding: 'utf8',
    stdio: options.capture ? 'pipe' : 'inherit',
  })

  if (result.error) throw result.error
  return result
}

function text(command, commandArgs) {
  const result = output(command, commandArgs, {capture: true})
  if (result.status !== 0) {
    if (result.stderr) process.stderr.write(result.stderr)
    process.exit(result.status ?? 1)
  }
  return result.stdout.trim()
}

function run(command, commandArgs) {
  const result = output(command, commandArgs)
  if (result.status !== 0) process.exit(result.status ?? 1)
}

if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: npm run deploy -- "Commit message" [--dry-run]')
  console.log('\nStage the intended files before running. The deployment will:')
  for (const [index, step] of plan.entries()) console.log(`${index + 1}. ${step}`)
  process.exit(0)
}

if (dryRun) {
  console.log('Deployment plan:')
  for (const [index, step] of plan.entries()) console.log(`${index + 1}. ${step}`)
  process.exit(0)
}

if (!message) {
  console.error('A commit message is required. Run: npm run deploy -- "Describe the change"')
  process.exit(1)
}

if (text('git', ['branch', '--show-current']) !== 'master') {
  console.error('Deployment must run from master.')
  process.exit(1)
}

run('git', ['fetch', 'origin', 'master'])
const head = text('git', ['rev-parse', 'HEAD'])
const remoteHead = text('git', ['rev-parse', 'origin/master'])
if (head !== remoteHead) {
  console.error('Local master is not synchronized with origin/master. Pull or resolve the branch first.')
  process.exit(1)
}

if (output('git', ['diff', '--cached', '--quiet']).status === 0) {
  console.error('No staged changes found. Stage the intended files with git add first.')
  process.exit(1)
}

if (output('git', ['diff', '--quiet']).status !== 0) {
  console.error('Unstaged tracked changes found. Stage or discard them before deploying.')
  process.exit(1)
}

console.log('\nStaged files:')
run('git', ['diff', '--cached', '--name-status'])

console.log('\n1/5 Validating the Astro site...')
run(npm, ['run', 'check'])
run(npm, ['run', 'build'])

console.log('\n2/5 Validating Sanity Studio...')
run(npm, ['--prefix', 'studio', 'run', 'check'])

console.log('\n3/5 Deploying Sanity...')
run(npm, ['--prefix', 'studio', 'run', 'schemas:deploy'])
run(npm, ['--prefix', 'studio', 'run', 'deploy'])

console.log('\n4/5 Committing staged changes...')
run('git', ['commit', '-m', message])

console.log('\n5/5 Pushing master...')
run('git', ['push', 'origin', 'master'])

console.log('\nStudio deployed and master pushed. Cloudflare will deploy the public site from the new commit.')
