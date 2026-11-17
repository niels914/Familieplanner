/**
 * Chromium starten via Playwright, voor de browsertest, het meetscript en de iconen.
 *
 * Playwright moet geïnstalleerd zijn (`npm i -g playwright`, of via NODE_PATH vindbaar).
 * De browser komt uit CHROMIUM_PATH, of uit PLAYWRIGHT_BROWSERS_PATH, of anders de
 * standaardbrowser van Playwright.
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

async function loadChromium() {
  try {
    return (await import('playwright')).chromium;
  } catch {
    const global = process.env.NODE_PATH?.split(':').find((p) => existsSync(join(p, 'playwright')));
    if (!global) {
      console.error('Playwright ontbreekt. Installeer met: npm i -g playwright');
      process.exit(1);
    }
    return (await import(join(global, 'playwright', 'index.mjs'))).chromium;
  }
}

function browserPad() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  const root = process.env.PLAYWRIGHT_BROWSERS_PATH;
  if (!root || !existsSync(root)) return undefined;
  const map = readdirSync(root).find((d) => d.startsWith('chromium-'));
  // Nieuwere Playwright-versies zetten Chromium in chrome-linux64.
  return map ? ['chrome-linux', 'chrome-linux64'].map((d) => join(root, map, d, 'chrome')).find(existsSync) : undefined;
}

export async function launchChromium() {
  const chromium = await loadChromium();
  return chromium.launch({ executablePath: browserPad() });
}
