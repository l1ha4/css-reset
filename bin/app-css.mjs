const resetImport = "@import './resets/app-resets.css';"

export function withResetImport(bytes) {
  const css = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes)
  const newline = css.includes('\r\n') ? '\r\n' : '\n'
  const header = /^(?:\uFEFF)?(?:@charset "[^"]+";[ \t]*(?:\r?\n)?)?/i.exec(css)[0]
  const body = css.slice(header.length)
  // Consume comments and quoted strings as tokens so examples inside them are preserved.
  const tokens =
    /\/\*[\s\S]*?(?:\*\/|$)|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|[{}]|@import\s*(?:(['"])(?:\.\/)?resets\/app-resets\.css\1|url\(\s*(['"]?)(?:\.\/)?resets\/app-resets\.css\2\s*\))\s*;/gi
  let depth = 0
  const matches = []
  for (const token of body.matchAll(tokens)) {
    if (token[0] === '{') depth++
    else if (token[0] === '}') depth--
    else if (depth === 0 && token[0][0] === '@' && token[0].includes('resets/app-resets.css')) {
      matches.push(token)
    }
  }
  if (matches.length === 1 && /^(?:\s|\/\*[\s\S]*?\*\/)*$/.test(body.slice(0, matches[0].index))) {
    return bytes
  }
  let rest = body
  for (const match of matches.reverse()) {
    rest = rest.slice(0, match.index) + rest.slice(match.index + match[0].length)
  }
  const separator = header.endsWith(';') ? newline : ''
  return Buffer.from(header + separator + resetImport + newline + rest)
}
