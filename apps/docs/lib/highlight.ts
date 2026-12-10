// A small syntax highlighter for the docs' code blocks (TSX, HTML, CSS, shell). Good enough
// for short snippets; no dependency. Each token gets a class the CSS colours (.tk-*).

export type Token = { text: string; kind?: 'comment' | 'string' | 'tag' | 'attr' | 'keyword' | 'number' | 'punct' | 'fn' | 'prompt' };

const RULES: [RegExp, Token['kind']][] = [
  [/^(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|#(?= )[^\n]*)/, 'comment'],
  [/^(?:'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)/, 'string'],
  [/^<\/?(?=[A-Za-z>])/, 'punct'],
  [/^\/?>/, 'punct'],
  [/^(?:import|from|export|default|const|let|var|function|return|if|else|new|await|async|type|interface|as|true|false|null|undefined|typeof|class|implements|void|setup)\b/, 'keyword'],
  [/^@[A-Za-z_][\w]*/, 'fn'],
  [/^(?:pnpm|npm|npx|yarn|bunx?|dlx)\b/, 'prompt'],
  [/^-?\d+(?:\.\d+)?(?:px|rem|em|%|ms|s)?\b/, 'number'],
  [/^[A-Za-z_$][\w$]*(?=\()/, 'fn'],
  [/^[{}()[\];,.=:?!&|+*/%-]/, 'punct'],
];

export function highlight(code: string): Token[] {
  const out: Token[] = [];
  let rest = code;
  let afterLt = false; // the word after "<" or "</" is a tag name
  let inTag = false; // inside <tag ...> words followed by "=" are attributes
  const push = (text: string, kind?: Token['kind']) => {
    const last = out[out.length - 1];
    if (last && !last.kind && !kind) last.text += text;
    else out.push({ text, kind });
  };
  while (rest) {
    let matched = false;
    for (const [re, kind] of RULES) {
      const m = rest.match(re);
      if (!m) continue;
      const text = m[0];
      push(text, kind);
      if (kind === 'punct' && text.startsWith('<')) (afterLt = true), (inTag = true);
      else if (kind === 'punct' && text.endsWith('>')) inTag = false;
      rest = rest.slice(text.length);
      matched = true;
      break;
    }
    if (matched) continue;
    const word = rest.match(/^[A-Za-z_$][\w$.:-]*/);
    if (word) {
      const w = word[0];
      const kind = afterLt ? 'tag' : inTag && /^\s*=/.test(rest.slice(w.length)) ? 'attr' : undefined;
      push(w, kind);
      afterLt = false;
      rest = rest.slice(w.length);
      continue;
    }
    push(rest[0]!);
    rest = rest.slice(1);
  }
  return out;
}

/** Tokens split into lines, for line numbers. */
export function highlightLines(code: string): Token[][] {
  const lines: Token[][] = [[]];
  for (const t of highlight(code)) {
    const parts = t.text.split('\n');
    parts.forEach((p, i) => {
      if (i > 0) lines.push([]);
      if (p) lines[lines.length - 1]!.push({ text: p, kind: t.kind });
    });
  }
  return lines;
}
