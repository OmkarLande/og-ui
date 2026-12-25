import assert from 'node:assert/strict';
import { test } from 'node:test';
import { components } from './components.ts';
import { buildFrameworkExamples } from './frameworks.ts';
import { FRAMEWORKS } from './framework-list.ts';

test('every component generates valid examples for all 5 frameworks', () => {
  assert.equal(FRAMEWORKS.length, 5);
  for (const doc of components) {
    for (const v of doc.variants) {
      const ex = buildFrameworkExamples(doc, v);
      assert.ok(ex.react.includes('Og') || ex.react.includes('useOg'), `${doc.slug}/${v.label}: react should use Og* component`);
      assert.ok(ex.nextjs.length > 0, `${doc.slug}/${v.label}: nextjs empty`);
      assert.ok(ex.vue.includes('<template>') && ex.vue.includes('</template>'), `${doc.slug}/${v.label}: vue template missing`);
      assert.ok(ex.angular.includes('@Component(') && ex.angular.includes('standalone: true'), `${doc.slug}/${v.label}: angular @Component missing`);
      assert.ok(!ex.html.includes('{id}') && !ex.vue.includes('{id}') && !ex.angular.includes('{id}'), `${doc.slug}/${v.label}: unresolved {id}`);
    }
  }
});
