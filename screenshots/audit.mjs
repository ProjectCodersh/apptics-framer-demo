import { chromium } from 'playwright';

const TARGET = 'http://localhost:5175';
const OUT = 'd:/CwsAditya/apptics-framer-demo/screenshots';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(TARGET, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForTimeout(800);

// Slowly scroll to trigger all IntersectionObserver-based animations
const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
let y = 0;
while (y < pageHeight) {
  y += 150;
  await page.evaluate((pos) => window.scrollTo(0, pos), y);
  await page.waitForTimeout(180);
}
await page.waitForTimeout(1200);

// Section-level viewport screenshots
const sections = ['features','benefits','comparison','onboarding','testimonials','calculator','faq'];
for (const id of sections) {
  const el = await page.locator(`[id="${id}"]`).first();
  const count = await el.count();
  if (count > 0) {
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/section_${id}.png` });
    console.log(`saved section_${id}.png`);
  } else {
    console.log(`MISSING id=${id}`);
  }
}

// Full page after animations triggered
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/desktop_animated.png`, fullPage: true });
console.log('saved desktop_animated.png');

await browser.close();
