/**
 * Renders the 1200x630 social cards into public/images/: the site-wide cover
 * and one per exam page, so a shared exam link previews as that exam rather
 * than as the homepage.
 *
 * The cards are designed in og-cards.html and drawn by Chrome, because sharp
 * cannot load the site's web font. Set CHROME_PATH if Chrome is elsewhere.
 *
 * Run with: npm run og
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const temp = mkdtempSync(join(tmpdir(), 'prepyo-og-'));

for (const card of ['cover', 'pte', 'ielts', 'tcf-tef', 'eps-topik', 'jlpt']) {
  const shot = join(temp, `${card}.png`);
  execFileSync(chrome, [
    '--headless', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,900', '--virtual-time-budget=3000',
    `--user-data-dir=${join(temp, 'profile')}`, `--screenshot=${shot}`, new URL(`og-cards.html?${card}`, import.meta.url).href,
  ], { stdio: 'ignore' });
  const out = `public/images/og-${card}.jpg`;
  await sharp(shot).extract({ left: 0, top: 0, width: 1200, height: 630 }).jpeg({ quality: 88, mozjpeg: true }).toFile(out);
  console.log('written', out);
}
