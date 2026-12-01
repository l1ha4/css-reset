#!/usr/bin/env node
import { createHash, randomUUID } from 'node:crypto'
import {
  lstat,
  mkdir,
  open,
  readFile,
  readdir,
  rename,
  rm,
  rmdir,
  writeFile
} from 'node:fs/promises'
import path from 'node:path'
import { createInterface } from 'node:readline/promises'
import { fileURLToPath } from 'node:url'
import { isDeepStrictEqual } from 'node:util'
import { withResetImport } from './app-css.mjs'

const source = fileURLToPath(new URL('../src/reset/', import.meta.url))
const resets = 'src/styles/resets/'
const manifestPath = resets + '.css-reset.json'
const app = 'src/styles/app.css'
const legacyWrapper = resets + 'app-resets.css'
const hash = data => createHash('sha256').update(data).digest('hex')

async function stat(file) {
  try {
    return await lstat(file)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

async function contents(file) {
  let parent = ''
  for (const part of file.split('/').slice(0, -1)) {
    parent = path.join(parent, part)
    const info = await stat(parent)
    if (info && !info.isDirectory()) throw new Error('Ожидался каталог без ссылки: ' + parent)
  }
  const info = await stat(file)
  if (!info) return null
  if (!info.isFile()) throw new Error('Ожидался обычный файл без ссылки: ' + file)
  return readFile(file)
}

function validateNames(names) {
  const seen = new Set()
  for (const name of names) {
    const key = name.toLowerCase()
    if (
      !key.endsWith('.css') ||
      key === 'app-resets.css' ||
      seen.has(key) ||
      name
        .split('/')
        .some(
          part =>
            !/^[\w-][\w.-]*$/.test(part) ||
            part.endsWith('.') ||
            /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(part)
        )
    )
      throw new Error('Недопустимый путь управляемого файла: ' + name)
    seen.add(key)
  }
}

function previousFiles(bytes) {
  if (!bytes) return {}
  const manifest = JSON.parse(bytes)
  if (
    typeof manifest?.version !== 'string' ||
    !manifest.files ||
    typeof manifest.files !== 'object' ||
    Array.isArray(manifest.files) ||
    !Object.values(manifest.files).every(
      value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value)
    )
  ) {
    throw new Error('Повреждён манифест ' + manifestPath)
  }
  validateNames(Object.keys(manifest.files))
  return manifest.files
}

async function makePlan(command) {
  const manifest = await contents(manifestPath)
  if (command === 'update' && !manifest)
    throw new Error('Манифест отсутствует. Запустите css-reset init.')
  const previous = previousFiles(manifest)
  const entries = await readdir(source, { recursive: true, withFileTypes: true })
  const names = entries
    .filter(entry => entry.isFile() && entry.name.endsWith('.css'))
    .map(entry =>
      path.relative(source, path.join(entry.parentPath, entry.name)).split(path.sep).join('/')
    )
    .sort()
  const all = [...new Set([...names, ...Object.keys(previous)])]
  validateNames(all)
  const files = {}
  const changes = []
  const conflicts = []
  function plan(file, before, after) {
    if (before === after || (before && after && before.equals(after))) return
    changes.push({ file, before, after })
  }
  for (const name of all) {
    const file = resets + name
    const before = await contents(file)
    const after = names.includes(name) ? await readFile(path.join(source, name)) : null
    if (after) files[name] = hash(after)
    const managed = Object.hasOwn(previous, name)
    if (before && !managed) {
      conflicts.push(
        file +
          (before.equals(after)
            ? ' — существующий файл будет принят под управление'
            : ' — пользовательский файл будет заменён, его содержимое будет потеряно')
      )
    } else if (
      managed &&
      (before ? hash(before) : null) !== previous[name] &&
      (before ? !after || !before.equals(after) : after)
    ) {
      conflicts.push(
        file +
          (before
            ? ' — ручные изменения будут потеряны'
            : ' — удалённый вручную файл будет восстановлен')
      )
    } else if (command === 'init' && before && (!after || !before.equals(after))) {
      conflicts.push(file + ' — существующий файл будет заменён или удалён')
    }
    plan(file, before, after)
  }
  const appBefore = await contents(app)
  const { content, usesLegacyWrapper } = withResetImport(appBefore ?? Buffer.alloc(0))
  if (
    usesLegacyWrapper ||
    Object.hasOwn(previous, 'app-reset.css') ||
    Object.hasOwn(previous, 'global-reset.css')
  ) {
    const before = await contents(legacyWrapper)
    if (before) {
      const css = before.toString('utf8').trim()
      if (/^@import\s+(['"])\.\/(?:app|global)-reset\.css\1\s*;$/.test(css)) {
        plan(legacyWrapper, before, null)
      } else {
        throw new Error(
          'Перенесите свои правила и импорты из ' +
            legacyWrapper +
            ' в app.css или отдельный файл, затем удалите старый app-resets.css и повторите команду.'
        )
      }
    }
  }
  plan(app, appBefore, content)
  const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url)))
  plan(manifestPath, manifest, Buffer.from(JSON.stringify({ version, files }, null, 2) + '\n'))
  return { changes, conflicts }
}

async function confirm(conflicts, force) {
  if (!conflicts.length) return true
  console.error('Конфликты:\n' + conflicts.map(file => '  ' + file).join('\n'))
  if (force) return true
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error(
      'Требуется подтверждение в интерактивном терминале. Для автоматизации используйте --force.'
    )
  }
  const prompt = createInterface({ input: process.stdin, output: process.stdout })
  try {
    return /^(y|yes|д|да)$/i.test((await prompt.question('Продолжить? [y/N] ')).trim())
  } finally {
    prompt.close()
  }
}

async function apply(changes) {
  const done = []
  const directories = new Set()
  try {
    for (const { file, before, after } of changes) {
      const current = await contents(file)
      if (before ? !current?.equals(before) : current !== null)
        throw new Error('Файл изменился: ' + file)
      if (after) {
        let directory = ''
        for (const part of file.split('/').slice(0, -1)) {
          directory = path.join(directory, part)
          if (!(await stat(directory))) {
            await mkdir(directory)
            directories.add(directory)
          }
        }
        const temporary = file + '.' + randomUUID() + '.tmp'
        try {
          await writeFile(temporary, after, { flag: 'wx', mode: (await stat(file))?.mode })
          await rename(temporary, file)
        } finally {
          await rm(temporary, { force: true })
        }
      } else {
        await rm(file)
      }
      done.push({ file, before })
    }
  } catch (error) {
    for (const { file, before } of done.reverse()) {
      if (before) await writeFile(file, before)
      else await rm(file)
    }
    for (const dir of [...directories].sort((a, b) => b.length - a.length)) {
      await rmdir(dir).catch(error => {
        if (error.code !== 'ENOTEMPTY') throw error
      })
    }
    throw error
  }
}

async function main() {
  const [command, ...args] = process.argv.slice(2)
  if (!['init', 'update'].includes(command) || args.some(arg => arg !== '--force')) {
    throw new Error('Использование: css-reset <init|update> [--force]')
  }
  const plan = await makePlan(command)
  if (!(await confirm(plan.conflicts, args.includes('--force')))) {
    console.log('Отменено. Файлы сохранены без изменений.')
    return
  }
  if (!plan.changes.length) return console.log('Локальные сбросы уже актуальны.')
  const lockPath = '.css-reset.lock'
  const lock = await open(lockPath, 'wx').catch(error => {
    if (error.code === 'EEXIST')
      throw new Error('Обнаружен ' + lockPath + '. Проверьте, завершилась ли предыдущая команда.')
    throw error
  })
  try {
    const current = await makePlan(command)
    if (!isDeepStrictEqual(current, plan))
      throw new Error('Файлы изменились во время проверки. Повторите команду.')
    await apply(plan.changes)
  } finally {
    await lock.close()
    await rm(lockPath)
  }
  console.log('Локальные сбросы обновлены.')
  if (plan.changes.some(change => change.file === app && !change.before)) {
    console.log('Подключите созданный src/styles/app.css к приложению.')
  }
}

main().catch(error => {
  console.error('css-reset: ' + error.message)
  process.exitCode = 1
})
