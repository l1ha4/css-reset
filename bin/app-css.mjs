const resetPath = 'resets/app.reset.css'
const resetImport = `@import './${resetPath}';`

export function withResetImport(bytes) {
  const css = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes)
  const newline = css.includes('\r\n') ? '\r\n' : '\n'
  const header = /^(?:\uFEFF)?(?:@charset "[^"]+";[ \t]*(?:\r?\n)?)?/i.exec(css)[0]
  const body = css.slice(header.length)
  // Consume comments and quoted strings as tokens so examples inside them are preserved.
  const tokens =
    /\/\*[\s\S]*?(?:\*\/|$)|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|[{}]|@import\s*(?:(['"])(?:\.\/)?(resets\/(?:app\.reset|app-resets?|global-reset)\.css)\1|url\(\s*(['"]?)(?:\.\/)?(resets\/(?:app\.reset|app-resets?|global-reset)\.css)\3\s*\))\s*([^;{}]*);/gi
  let depth = 0
  const matches = []
  let usesLegacyWrapper = false
  for (const token of body.matchAll(tokens)) {
    if (token[0] === '{') depth++
    else if (token[0] === '}') depth--
    else if (depth === 0 && (token[2] || token[4])) {
      const importedPath = token[2] || token[4]
      if (token[5].trim()) {
        throw new Error('Вручную обновите импорт ' + importedPath + ' с условиями в app.css.')
      }
      if (importedPath.toLowerCase() === 'resets/app-resets.css') usesLegacyWrapper = true
      matches.push(token)
    }
  }
  if (
    matches.length === 1 &&
    (matches[0][2] || matches[0][4]) === resetPath &&
    /^(?:\s|\/\*[\s\S]*?\*\/)*$/.test(body.slice(0, matches[0].index))
  ) {
    return { content: bytes, usesLegacyWrapper }
  }
  let rest = body
  for (const match of matches.reverse()) {
    rest = rest.slice(0, match.index) + rest.slice(match.index + match[0].length)
  }
  const separator = header.endsWith(';') ? newline : ''
  return {
    content: Buffer.from(header + separator + resetImport + newline + rest),
    usesLegacyWrapper
  }
}
