// Loads the playground in every theme × mode and fails on serious or critical axe violations.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { themes } from '@og-ui/tokens';

for (const { name } of themes) {
  for (const mode of ['light', 'dark']) {
    test(`axe: ${name}/${mode}`, async ({ page }) => {
      await page.goto(`/?theme=${name}&mode=${mode}&count=4`);
      await page.evaluate(() => document.fonts.ready);
      // Entrances fade in, and text at part opacity fails contrast. Loops never end, so leave them.
      await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime)).forEach((a) => a.finish()));
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      const bad = violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => `${n.target} ${n.failureSummary?.split('\n')[1] ?? ''}`).join(' | ')}`);
      expect(bad, bad.join('\n')).toEqual([]);
    });
  }
}
