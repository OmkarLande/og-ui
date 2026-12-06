import assert from 'node:assert/strict';
import { test } from 'node:test';
import { components, withIds } from './components.ts';
import { htmlToJsx } from './jsx.ts';

test('htmlToJsx converts attributes, styles, events and form defaults', () => {
  assert.equal(
    htmlToJsx('<label class="a" for="x"><input type="checkbox" checked disabled /> Hi</label>'),
    '<label className="a" htmlFor="x"><input type="checkbox" defaultChecked disabled /> Hi</label>',
  );
  assert.equal(htmlToJsx('<div style="width: 100%; --og-accent: #f00"></div>'), "<div style={{ width: '100%', '--og-accent': '#f00' }}></div>");
  assert.equal(htmlToJsx('<img src="/a.jpg" alt="A">'), '<img src="/a.jpg" alt="A" />');
  assert.match(htmlToJsx('<select><option>Free</option><option selected>Pro</option></select>'), /<select defaultValue="Pro"><option>Free<\/option><option>Pro<\/option>/);
  assert.match(htmlToJsx(`<button onclick="go('x')">a</button>`), /onClick=\{\(\) => go\('x'\)\}/);
});

test('htmlToJsx wraps only real sibling roots in a fragment', () => {
  assert.doesNotMatch(htmlToJsx('<div>\n<div>a</div>\n<img src="x">\n</div>'), /^<>/);
  assert.match(htmlToJsx('<button>a</button>\n<input>'), /^<>/);
});

test('every docs example converts without HTML-only attributes', () => {
  for (const c of components)
    for (const v of c.variants) {
      const j = htmlToJsx(withIds(v.html, c.slug));
      assert.ok(!/\sclass=|\sfor=|\sonclick=|\stabindex=|style="|\schecked\b|<option[^>]*\sselected/.test(j), `${c.slug} / ${v.label}`);
    }
});
