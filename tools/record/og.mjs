/**
 * 分享預覽圖：把網址貼到 LINE、LinkedIn 時出現的那張（1200×630）。
 *
 *   node og.mjs   →  ../../public/media/home/og.jpg
 *
 * 大標、介紹、三個佐證都讀 src/data/home.ts，首頁改了就重跑一次。
 * 分享出去的地方會把圖快取很久，換圖時把 src/data/site.ts 的 OG_IMAGE ?v= 加一。
 */
import { chromium } from 'playwright-core';
import { statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HERO } from '../../src/data/home.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const MEDIA = path.join(here, '../../public/media/home');

const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@500&family=Noto+Sans+TC:wght@500;700&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#0a0a0b;color:#f2f3f1;font-family:Geist,'Noto Sans TC',sans-serif;padding:76px 64px 64px;display:flex;flex-direction:column}
h1{font-size:148px;line-height:1.1;letter-spacing:-.03em;font-weight:700;margin-left:-6px;white-space:nowrap}
p{font-size:36px;line-height:1.4;margin-top:26px;color:#c9cdca}
div{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin-top:auto}
section{border-top:2px solid #4a4e4c;padding-top:20px}
b{display:block;font-size:52px;line-height:1.15;font-weight:500;letter-spacing:-.03em}
span{display:block;font-size:24px;line-height:1.4;margin-top:8px;color:#a3a6a4;text-wrap:balance}
</style>
<h1>${HERO.title[1]}</h1>
<p>${HERO.intro[1]}</p>
<div>${HERO.proof.map((s) => `<section><b>${s.n[1]}</b><span>${s.l[1]}</span></section>`).join('')}</div>`;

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
