/**
 * CPE 衝刺站 —— 8 秒，兩個動作。2026-12-26 照新版重寫（舊版錄的是 49 題的首頁）。
 *
 * 從題庫頁開始：標題就寫著「CPE56 選集 · 14 大題型 · 56 題」。
 * ① 捲到題卡 —— 這是一個題庫，不是一篇筆記。
 * ② 點「看解法」—— 思路、第一步、範例、程式碼都在裡面。
 */
export default async function (page, k) {
  await k.sleep(1900); // 標題那句「56 題」要讀得完
  await k.scrollTo(page, 640, 1000);
  await k.sleep(450);
  await k.tap(page, 'button.seebtn', { move: 620, settle: 1500, nth: 1 });
  await page.evaluate(() => window.__curHide());
  await k.sleep(1500);
}
