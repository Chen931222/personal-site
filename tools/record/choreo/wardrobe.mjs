/**
 * PairThis 搭這件 —— 8 秒，兩個動作。2026-12-26 重寫（舊版錄的是已經不在的衣物畫廊）。
 *
 * ① 點「看看穿搭示範」—— 照今天的天氣配好一套。
 * ② 點「上課,不要外套」—— 打一句話，整套重挑，理由也跟著換。
 *
 * 網址帶 ?notrack（見 probe.json）：錄影不能算進訪客數，首頁寫的 290 是真人。
 */
const mark = (page, text) =>
  page.waitForFunction((t) => {
    const el = [...document.querySelectorAll('button')].find((b) => b.offsetParent && b.textContent.includes(t));
    if (el) el.dataset.rec = '1';
    return !!el;
  }, text, { timeout: 8000 });

export default async function (page, k) {
  await mark(page, '看看穿搭示範');
  await k.sleep(900);
  await k.tap(page, '[data-rec]', { move: 560, settle: 1500 });
  await mark(page, '不要外套');
  await k.tap(page, '[data-rec]', { move: 560, settle: 1700 });
  await page.evaluate(() => window.__curHide());
  await k.sleep(1200);
}
