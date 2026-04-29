const { spawn } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const home = os.homedir()
const extensionsPath = path.join(home, '.config', 'coc', 'extensions')
const pkgPath = path.join(extensionsPath, 'package.json')

const readJSON = (p) => JSON.parse(fs.readFileSync(p, 'utf8'))
const writeJSON = (p, c) => fs.writeFileSync(p, `${JSON.stringify(c, null, 2)}\n`)

const run = (cwd, cmd, ...args) =>
  new Promise((resolve, reject) => {
    console.log(`> ${cmd} ${args.join(' ')}`)
    const c = spawn(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' })
    c.on('close', (code) =>
      code === 0 ? resolve(code) : reject(new Error(`${cmd} exited ${code}`)),
    )
  })

const add = async () => {
  const pkg = readJSON(pkgPath)
  pkg.dependencies = pkg.dependencies || {}
  pkg.dependencies['coc-sourcekit'] = '*'
  writeJSON(pkgPath, pkg)

  await run('.', 'npm', 'link')
  await run(extensionsPath, 'npm', 'link', 'coc-sourcekit')
}

const remove = async () => {
  await run('.', 'npm', 'unlink')
  await run(extensionsPath, 'npm', 'unlink', 'coc-sourcekit')

  const pkg = readJSON(pkgPath)
  if (pkg.dependencies?.['coc-sourcekit']) {
    delete pkg.dependencies['coc-sourcekit']
    writeJSON(pkgPath, pkg)
  }

  await run(extensionsPath, 'npm', 'install', 'coc-sourcekit')
}

const main = async (action) => {
  switch (action) {
    case 'add':
      return add()
    case 'remove':
      return remove()
    default:
      console.error('Usage: link (add|remove)')
      process.exit(1)
  }
}

main(process.argv[2]).catch((e) => {
  console.error(e.message)
  process.exit(1)
})
