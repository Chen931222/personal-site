/**
 * 分享預覽圖：把網址貼到 LINE、LinkedIn 時出現的那張（1200×630）。
 *
 *   node og.mjs   →  ../../public/media/home/og.jpg
 *
 * 大標和影片縮圖都讀 src/data/home.ts，首頁數字改了就重跑一次。
 * 分享出去的地方會把圖快取很久，換圖時把 src/data/site.ts 的 OG_IMAGE ?v= 加一。
 */
import { chromium } from 'playwright-core';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HERO, VIDEOS } from '../../src/data/home.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const MEDIA = path.join(here, '../../public/media/home');
const thumb = (n) => `data:image/webp;base64,${readFileSync(path.join(MEDIA, `${n}.webp`)).toString('base64')}`;

const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@500&family=Noto+Sans+TC:wght@500;700&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#0a0a0b;color:#f2f3f1;font-family:Geist,'Noto Sans TC',sans-serif;padding:50px 56px 0}
p{font-size:32px;line-height:1.2;font-weight:500;display:flex;justify-content:space-between}
p span{color:#a3a6a4}
h1{font-size:120px;line-height:1.1;letter-spacing:-.03em;font-weight:700;margin:20px 0 30px -4px;white-space:nowrap}
div{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
img{display:block;width:100%;border-radius:8px}
</style>
<p>朱亞承<span>中興大學資訊管理學系</span></p>
<h1>${HERO.title[1]}</h1>
<div>${VIDEOS.map((v) => `<img src="${thumb(v.img)}">`).join('')}</div>`;

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const out = path.join(MEDIA, 'og.jpg');
await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
await browser.close();
console.log(`OK  og.jpg  ${Math.round(statSync(out).size / 1024)}KB`);
