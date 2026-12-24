// Turns an example's HTML into the same markup as JSX, for the docs' React tab.
// Covers what lib/components.ts uses: class/for, camelCase attributes, inline styles,
// onclick strings, void elements, uncontrolled form values and <option selected>.

const RENAME: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  popovertarget: 'popoverTarget',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  autocomplete: 'autoComplete',
  inputmode: 'inputMode',
  spellcheck: 'spellCheck',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  checked: 'defaultChecked',
};
const VOID = /<(input|img|br|hr|source|meta|link)\b([^>]*?)\s*\/?>/g;

const camel = (s: string) => s.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

function styleObject(css: string) {
  const parts = css
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const i = d.indexOf(':');
      const prop = d.slice(0, i).trim();
      const value = d.slice(i + 1).trim().replace(/'/g, "\\'");
      return `${prop.startsWith('--') ? `'${prop}'` : camel(prop)}: '${value}'`;
    });
  return `{{ ${parts.join(', ')} }}`;
}

function attrs(tag: string, list: string) {
  return list.replace(/\s([a-zA-Z][\w-]*)(?:="([^"]*)")?/g, (whole, name: string, value?: string) => {
    const lower = name.toLowerCase();
    if (lower === 'style' && value !== undefined) return ` style=${styleObject(value)}`;
    if (lower === 'onclick' && value !== undefined) return ` onClick={() => ${value}}`;
    if (lower === 'value' && (tag === 'input' || tag === 'textarea')) return ` defaultValue="${value ?? ''}"`;
    if (lower.startsWith('aria-') || lower.startsWith('data-')) return whole;
    const renamed = RENAME[lower] ?? (lower.includes('-') ? camel(lower) : name);
    return value === undefined ? ` ${renamed}` : ` ${renamed}="${value}"`;
  });
}

export function htmlToJsx(html: string) {
  let out = html
    .replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}')
    // <select> takes the selected option's value as defaultValue; React warns on <option selected>.
    .replace(/<select\b([^>]*)>([\s\S]*?)<\/select>/g, (all, a: string, body: string) => {
      const m = body.match(/<option\b([^>]*)\sselected\b([^>]*)>([^<]*)</);
      if (!m) return all;
      const val = (m[1] + m[2]).match(/value="([^"]*)"/)?.[1] ?? m[3]!.trim();
      return `<select${a} defaultValue="${val}">${body.replace(/(<option\b[^>]*)\sselected\b/, '$1')}</select>`;
    })
    .replace(/<([a-zA-Z][\w-]*)((?:\s[^>]*?)?)(\s*\/?)>/g, (_, tag: string, list: string, end: string) => `<${tag}${attrs(tag.toLowerCase(), list)}${end}>`)
    .replace(VOID, (_, tag: string, list: string) => `<${tag}${list} />`);
  // More than one root element needs a fragment.
  if (rootCount(html) > 1) out = `<>\n${out.replace(/^/gm, '  ')}\n</>`;
  return out;
}

const VOID_TAGS = new Set(['input', 'img', 'br', 'hr', 'source', 'meta', 'link']);

/** Top-level elements in an HTML snippet, by tracking tag depth. */
function rootCount(html: string) {
  let depth = 0;
  let roots = 0;
  for (const [, close, name, selfClose] of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g)) {
    if (close) depth--;
    else {
      if (depth === 0) roots++;
      if (!selfClose && !VOID_TAGS.has(name!.toLowerCase())) depth++;
    }
  }
  return roots;
}
