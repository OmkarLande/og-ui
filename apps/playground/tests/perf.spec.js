// Performance budgets per theme on the 600-card stress test (~3,000 components).
// Runs with 2x CPU throttling to stand in for a mid-range laptop (Lighthouse uses 4x for
// phones). Run: pnpm test:perf. Timings are noisy; budgets leave headroom.
import { test, expect } from '@playwright/test';
import { themes } from '@og-ui/tokens';

const BUDGET = {
  switchMs: 50, // median time from setting data-og-theme to the next frame
  scrollFps: 45, // average frames per second while scrolling
  // Main-thread time per button hovered, net of background work. Themes that lift on hover
  // (clay, aurora, liquid-glass) pay ~12 ms for layer promotion; flat themes ~4 ms.
  hoverCpuMs: 15,
};
const CPU_THROTTLE = 2;

const results = [];

for (const { name } of themes) {
  test(`perf: ${name}`, async ({ page }) => {
    const cdp = await page.context().newCDPSession(page);
    await page.goto(`/?count=600&mode=light&theme=${name}`);
    await page.evaluate(() => document.fonts.ready);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_THROTTLE });
    await cdp.send('Performance.enable');

    // Theme switch: away and back, measuring the switch back to this theme. Median of 5.
    const other = themes.find((t) => t.name !== name).name;
    const switchMs = await page.evaluate(
      async ({ name, other }) => {
        const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const html = document.documentElement;
        const times = [];
        for (let i = 0; i < 5; i++) {
          html.setAttribute('data-og-theme', other);
          await frame();
          const t0 = performance.now();
          html.setAttribute('data-og-theme', name);
          await frame();
          times.push(performance.now() - t0);
        }
        return times.sort((a, b) => a - b)[2];
      },
      { name, other },
    );

    // Single samples swing a lot on a busy machine; take the median of three.
    const median3 = async (sample) => {
      const xs = [await sample(), await sample(), await sample()];
      return xs.sort((a, b) => a - b)[1];
    };

    // Scroll: one scroll step per frame for 1.5 s, count frames.
    const scrollFps = await median3(() =>
      page.evaluate(
        () =>
          new Promise((resolve) => {
            window.scrollTo(0, 0);
            let frames = 0;
            const start = performance.now();
            const step = (now) => {
              frames++;
              window.scrollBy(0, 60);
              if (now - start < 1500) requestAnimationFrame(step);
              else resolve((frames * 1000) / (now - start));
            };
            requestAnimationFrame(step);
          }),
      ),
    );

    // Hover: main-thread task time while the pointer visits up to 60 buttons in the grid.
    await page.evaluate(() => document.getElementById('grid').scrollIntoView());
    const boxes = await page.locator('#grid .og-button').evaluateAll((els) =>
      els
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.top >= 0 && r.bottom <= innerHeight)
        .slice(0, 60)
        .map((r) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 })),
    );
    const task = async () =>
      (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value;
    // Warm up: the first pointer moves after a scroll pay for catch-up work, not hover.
    for (let i = 0; i < 24; i++) await page.mouse.move(2, 2 + i, { steps: 2 });
    await page.waitForTimeout(1000);
    // Baseline: the same number of moves over empty page edge, so background work
    // (skeleton shimmer, progress bars) during the round-trips cancels out.
    const settle = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const cpuOf = async (points) => {
      const before = await task();
      for (const p of points) await page.mouse.move(p.x, p.y, { steps: 2 });
      await settle();
      return ((await task()) - before) * 1000;
    };
    const edge = boxes.map((b, i) => ({ x: 2, y: b.y + (i % 2) }));
    const hoverCpuMs = await median3(async () => {
      const base = await cpuOf(edge);
      return Math.max(0, (await cpuOf(boxes)) - base) / boxes.length;
    });

    const r = { theme: name, switchMs: +switchMs.toFixed(1), scrollFps: +scrollFps.toFixed(1), hoverCpuMs: +hoverCpuMs.toFixed(1), hovered: boxes.length };
    results.push(r);
    console.log(JSON.stringify(r));

    expect.soft(switchMs, 'theme switch (ms)').toBeLessThan(BUDGET.switchMs);
    expect.soft(scrollFps, 'scroll FPS').toBeGreaterThan(BUDGET.scrollFps);
    expect(boxes.length, 'buttons in view to hover').toBeGreaterThan(10);
    expect.soft(hoverCpuMs, 'hover CPU per button (ms)').toBeLessThan(BUDGET.hoverCpuMs);
  });
}

test.afterAll(() => {
  if (!results.length) return;
  console.table(results);
  const slowest = [...results].sort((a, b) => b.switchMs - a.switchMs)[0];
  console.log(`Slowest theme switch: ${slowest.theme} (${slowest.switchMs} ms)`);
});
