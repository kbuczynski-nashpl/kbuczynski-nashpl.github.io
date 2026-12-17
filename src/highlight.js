// A small, purpose-built highlighter for the files on this site.
// Returns lines of tokens: [{ c: className | null, v: text, href? }]

const RULES = {
  php: [
    ['com', /\/\*[\s\S]*?\*\/|\/\/[^\n]*/y],
    ['tag', /<\?php/y],
    ['str', /'(?:[^'\\\n]|\\.)*'/y],
    ['var', /\$\w+/y],
    ['kw', /\b(?:namespace|use|final|class|extends|implements|public|protected|private|function|return|new|static|readonly)\b/y],
    ['type', /\b(?:array|string|int|bool|void)\b|\b[A-Z][A-Za-z0-9_]*\b/y],
    ['fn', /\b[a-z_]\w*(?=\()/y],
    ['op', /=>|->|::/y],
  ],
  yaml: [
    ['com', /#[^\n]*/y],
    ['key', /^[ \t]*[\w-]+(?=:)/my],
    ['bullet', /^[ \t]*-(?= )/my],
    ['str', /(?<=- )[^\n#]*[^\s#]/y],
  ],
  md: [
    ['com', /<!--[\s\S]*?-->/y],
    ['fence', /^```[^\n]*$/my],
    ['head', /^#{1,6} [^\n]*/my],
    ['quote', /^> [^\n]*/my],
    ['hr', /^(?:---+|\*\*\*+)$/my],
    ['bullet', /^[ \t]*(?:[-*+]|\d+\.)(?= )/my],
    ['code', /`[^`\n]+`/y],
    ['bold', /\*\*[^*\n]+\*\*/y],
    ['link', /!?\[[^\]\n]*\]\([^)\s]+\)/y],
  ],
}

const SAFE_URL = /^(https?:|mailto:)/

function hrefFor(cls, value) {
  if (cls === 'str') {
    const inner = value.slice(1, -1)
    return SAFE_URL.test(inner) ? inner : undefined
  }
  if (cls === 'link') {
    const url = value.match(/\]\(([^)\s]+)\)$/)?.[1]
    return url && SAFE_URL.test(url) ? url : undefined
  }
}

export function highlight(text, lang) {
  const rules = RULES[lang] ?? []
  const tokens = []
  let plain = ''
  let i = 0
  outer: while (i < text.length) {
    for (const [c, re] of rules) {
      re.lastIndex = i
      const m = re.exec(text)
      if (m && m[0].length) {
        if (plain) { tokens.push({ c: null, v: plain }); plain = '' }
        tokens.push({ c, v: m[0], href: hrefFor(c, m[0]) })
        i += m[0].length
        continue outer
      }
    }
    plain += text[i++]
  }
  if (plain) tokens.push({ c: null, v: plain })

  // Split multi-line tokens into per-line tokens.
  const lines = [[]]
  for (const t of tokens) {
    t.v.split('\n').forEach((part, k) => {
      if (k > 0) lines.push([])
      if (part) lines[lines.length - 1].push({ ...t, v: part })
    })
  }
  return lines
}
