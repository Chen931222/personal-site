/**
 * 2027 年的計畫：首頁「目前正在努力」和 /2027 共用。
 *
 * 來源是站主自己的「2027 證照與競賽總表」（claude.ai 的私人頁，外人打不開，所以在站上重做一份）。
 * ⚠️ 這些是計畫，不是成績。考完把結果寫進 GOALS，不要讓「打算考」看起來像「考過了」。
 * 日期 2026-12-26 對過 CPE 與 iPAS 官網；DELE 台灣頁寫 11/14（六），但那天是週日，用官方行事曆的 11/13（六）。
 * est: true 是 2027 年還沒公布、照 2026 年推的，頁面上一律標出來。
 * 不放：費用、和隊友的比賽工作台、還沒公布的參賽作品。
 */
import type { Bi } from './home';

type D = readonly [month: number, day: number];

export const SITES = {
  cpe: 'https://cpe49-trainer.vercel.app/#go',
  ipas: 'https://ipas-ise-study.vercel.app',
  ruta: 'https://ruta-a2.vercel.app',
  es: 'https://miespanol.app',
  cloud: 'https://cloud-study-notes.vercel.app/stories',
};

/** 首頁那一段：每列連到我自己做的讀書網站。 */
export const NOW: { when: Bi; name: Bi; goal: Bi; site: Bi; href: string }[] = [
  {
    when: ['March', '3 月'],
    name: ['CPE, Taiwan’s college coding exam', 'CPE 大學程式能力檢定'],
    goal: ['Goal: solve 3 problems in 3 hours', '目標：3 小時答對 3 題'],
    site: ['CPE Trainer: 56 problems solved line by line', 'CPE 衝刺站：56 題逐行解法'],
    href: SITES.cpe,
  },
  {
    when: ['May, Aug', '5、8 月'],
    name: ['iPAS Information Security Engineer', 'iPAS 資安工程師'],
    goal: ['Goal: pass the junior level, then the intermediate', '目標：先過初級，再過中級'],
    site: ['iPAS study site: notes, plan and past papers', 'iPAS 讀書站：筆記、計畫、考古題'],
    href: SITES.ipas,
  },
  {
    when: ['Nov', '11 月'],
    name: ['DELE A2 Spanish', 'DELE A2 西班牙文'],
    goal: ['Goal: pass in Taipei', '目標：在台北考過'],
    site: ['Ruta A2: my route from Taichung to the exam', 'Ruta A2：從台中去考試的路線'],
    href: SITES.ruta,
  },
  {
    when: ['Later', '之後'],
    name: ['Cloud computing, National Skills Competition', '全國技能競賽，雲端運算'],
    goal: ['Not entered this round', '這屆沒報，先準備'],
    site: ['Cloud notes: what past competitors learned', '備賽講義：前輩的比賽心得'],
    href: SITES.cloud,
  },
];

/** 時間軸。main：那段時間的主力；side：同時進行。 */
export const LANES: { name: Bi; est?: boolean; what?: Bi; bars: { from: D; to: D; side?: boolean }[]; dot: D }[] = [
  { name: ['CPE', 'CPE'], bars: [{ from: [1, 1], to: [3, 23] }], dot: [3, 23] },
  { name: ['iPAS junior', 'iPAS 初級'], bars: [{ from: [1, 1], to: [3, 23], side: true }, { from: [3, 24], to: [5, 22] }], dot: [5, 22] },
  { name: ['iPAS intermediate', 'iPAS 中級'], bars: [{ from: [5, 24], to: [8, 21] }], dot: [8, 21] },
  { name: ['DELE A2', 'DELE A2'], bars: [{ from: [1, 1], to: [8, 21], side: true }, { from: [8, 22], to: [11, 13] }], dot: [11, 13] },
  { name: ['Shalun contest', '沙崙資安新秀'], est: true, what: ['fair ~', '媒合會約 '], bars: [{ from: [4, 19], to: [5, 14] }, { from: [6, 14], to: [8, 31] }], dot: [9, 10] },
];

export const GOALS: { name: Bi; date: Bi; goal: Bi; how: Bi; links: { t: Bi; href: string }[] }[] = [
  {
    name: ['Coding: CPE', '寫程式：CPE'],
    date: ['23 March', '3 月 23 日'],
    goal: ['Solve 3 problems.', '答對 3 題。'],
    how: [
      'Seven problems, three hours, on a computer. From 2027 one problem comes from the CPE56 set, so I start there. If I miss, I sit it again on 25 May.',
      '3 小時、7 題，上機寫。2027 年起固定有一題出自 CPE56 選集，所以先把那 56 題練熟。沒過的話，5 月 25 日再考一次。',
    ],
    links: [{ t: ['CPE Trainer', 'CPE 衝刺站'], href: SITES.cpe }],
  },
  {
    name: ['Security: iPAS', '資安：iPAS 資安工程師'],
    date: ['22 May, 21 August', '5 月 22 日、8 月 21 日'],
    goal: ['Junior first, then intermediate.', '先過初級，再過中級。'],
    how: [
      'Taiwan’s information security engineer certificate. Both levels in one year, junior in spring and intermediate in summer.',
      '經濟部的資安工程師能力鑑定。同一年考兩級，春天初級，夏天中級。',
    ],
    links: [{ t: ['iPAS study site', 'iPAS 讀書站'], href: SITES.ipas }],
  },
  {
    name: ['Spanish: DELE A2', '西班牙文：DELE A2'],
    date: ['13 November', '11 月 13 日'],
    goal: ['Pass A2.', '考過 A2。'],
    how: [
      'Reading with writing, and listening with speaking: both halves must pass. No exam centre in Taichung, so I go to Taipei. I practise on the Spanish site I built.',
      '讀寫、聽說兩組都要及格。台中沒有考場，要去台北考。練習用我自己做的西班牙文網站。',
    ],
    links: [
      { t: ['Mi Español', 'Mi Español'], href: SITES.es },
      { t: ['Ruta A2', 'Ruta A2'], href: SITES.ruta },
    ],
  },
];

export const CONTESTS: { state: Bi; name: Bi; p: Bi; link: Bi; href: string }[] = [
  {
    state: ['Preparing', '準備參加'],
    name: ['Shalun cybersecurity contest', '沙崙資安新秀大賽'],
    p: ['Build a security project as a team. The 2027 dates are not out yet. In 2026 it ran from May to September.', '組隊做一件資安專題。2027 年的日期還沒公布，2026 年是 5 月報名、9 月媒合會。'],
    link: ['2026 announcement', '2026 徵件公告'],
    href: 'https://news.stust.edu.tw/id/93494',
  },
  {
    state: ['Depends', '看 CPE 結果'],
    name: ['AIS3 summer security course', 'AIS3 資安暑期課程'],
    p: ['Free, but you need to pass an entrance exam. I sign up if CPE goes well.', '免費課程，要先考入學測驗。CPE 過了 3 題就報名。'],
    link: ['AIS3', 'AIS3 官網'],
    href: 'https://ais3.org/',
  },
  {
    state: ['With results', '有成果再申請'],
    name: ['DEVCORE security scholarship', 'DEVCORE 全國資安獎學金'],
    p: ['It asks for security research or contest results. The Shalun project could be mine.', '申請要有資安研究或比賽成果，沙崙的專題做完剛好可以用。'],
    link: ['2026 announcement', '2026 申請公告'],
    href: 'https://devco.re/blog/2026/09/07/2026-devcore-cybersecurity-scholarship-application-opens/',
  },
  {
    state: ['Next round', '下一屆再說'],
    name: ['National Skills Competition, cloud computing', '全國技能競賽，雲端運算'],
    p: ['I skipped this round. I have collected what past competitors said and what they got stuck on.', '這屆沒報。先整理好前輩的比賽心得，知道別人卡在哪。'],
    link: ['My cloud notes', '我的備賽講義'],
    href: SITES.cloud,
  },
];

/** 日期表。exam：考試；其餘是報名或活動。 */
export const DATES: { from: D; to?: D; t: Bi; exam?: boolean; est?: boolean }[] = [
  { from: [2, 15], to: [4, 13], t: ['iPAS junior sign-up', 'iPAS 初級報名'] },
  { from: [3, 9], to: [3, 19], t: ['CPE sign-up', 'CPE 報名'] },
  { from: [3, 23], t: ['CPE exam', 'CPE 考試'], exam: true },
  { from: [4, 14], to: [5, 2], t: ['AIS3 sign-up', 'AIS3 報名'], est: true },
  { from: [5, 14], t: ['Shalun contest entry due', '沙崙資安新秀交件'], est: true },
  { from: [5, 20], to: [7, 7], t: ['iPAS intermediate sign-up', 'iPAS 中級報名'] },
  { from: [5, 22], t: ['iPAS junior exam', 'iPAS 初級考試'], exam: true },
  { from: [5, 31], to: [9, 29], t: ['DELE A2 sign-up', 'DELE A2 報名'] },
  { from: [8, 21], t: ['iPAS intermediate exam', 'iPAS 中級考試'], exam: true },
  { from: [9, 10], t: ['Shalun talent fair', '沙崙人才媒合會'], est: true },
  { from: [11, 13], t: ['DELE A2 exam, Taipei', 'DELE A2 考試，台北'], exam: true },
];
