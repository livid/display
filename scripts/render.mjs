#!/usr/bin/env node
/**
 * render.mjs — Render an HTML file to a 1280x720 PNG using Playwright.
 *
 * Usage:
 *   node render.mjs <input.html> <output.png>
 *
 * Requires: npx playwright (with chromium installed)
 */
import { chromium } from "playwright";
import { readFileSync } from "fs";
import { resolve } from "path";

const [htmlPath, outPath] = process.argv.slice(2);
if (!htmlPath || !outPath) {
  console.error("Usage: node render.mjs <input.html> <output.png>");
  process.exit(1);
}

const WIDTH = 1280;
const HEIGHT = 720;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });

const html = readFileSync(resolve(htmlPath), "utf-8");
await page.setContent(html, { waitUntil: "networkidle" });

// Give any CSS animations/transitions a moment
await page.waitForTimeout(300);

await page.screenshot({ path: resolve(outPath), type: "png", fullPage: false });
await browser.close();

console.log(`Rendered ${outPath} (${WIDTH}x${HEIGHT})`);
