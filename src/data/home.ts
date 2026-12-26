/**
 * 首頁的內容（2026-12-26 站主定：先介紹自己，成果當佐證；頻道用本名放上來）。
 *
 * 每一組文字是 [英文, 中文]。
 * ⚠️ 數字只寫查得到的，更新時連日期一起改：
 *    - YouTube：頻道頁公開數字。2026-12-26 讀到 506,184 次觀看、1.15K 訂閱、40 支影片，
 *      開台日 2026-11-23。單支觀看數往下取到千位。
 *    - PairThis：Umami 近 90 天（2026-12-26 讀），290 位訪客、50 位有留下事件（用過功能或再回來）。
 *      有來源紀錄的 92 位裡 84 位來自 Threads。
 *    - 獎項：2026-12-26 對過兩份官方得獎名單（AWARDS 每列的連結就是出處）。
 *      三個獎都是和隊友拿的，作品主要是隊友做的 —— 分工那句不要拿掉。
 *      長照影音只到「入圍決賽」，12/31 公布得獎後要改。
 *    - 政策沙盤 49 條測試、OASIS 65 個測試：2026-12-14 對過。
 */
export type Bi = readonly [en: string, zh: string];

export const CHANNEL = 'https://www.youtube.com/@lusheguide';
export const PAIRTHIS = 'https://pairthis.app';

export const HERO = {
  title: ['I’m<br>Chu Ya-Cheng.', '我是朱亞承。'] as Bi,
  intro: [
    'I study Information Management at National Chung Hsing University. I build websites and make animated videos.',
    '中興大學資訊管理學系。我做網站，也做動畫影片。',
  ] as Bi,
  // 三個佐證，各連到下面講清楚的那一段。
  proof: [
    { n: ['500,000 views', '50 萬次'], l: ['on my YouTube channel in 33 days', 'YouTube 頻道 33 天的觀看數'], to: '#channel' },
    { n: ['1st place', '第 1 名'], l: ['National AI Project Competition, Tainan Enterprises track, as a team', '全國 AI 專題創意競賽，台南企業命題（團隊）'], to: '#awards' },
    { n: ['290 people', '290 人'], l: ['have opened PairThis, my outfit website', '打開過我做的穿搭網站 PairThis'], to: '#work' },
  ] as { n: Bi; l: Bi; to: string }[],
};

export const REEL = {
  title: ['500,000 views in 33 days', '33 天，50 萬次觀看'] as Bi,
  what: [
    'In November I started a YouTube channel of animated stories about being young and broke in Taiwan.',
    '十一月我開了一個 YouTube 頻道「魯蛇阿豪生存指南」，用動畫講台灣年輕人沒錢的日子。',
  ] as Bi,
  source: [
    '1,150 subscribers, 40 videos. Public YouTube numbers, 23 November to 26 December 2026.',
    '1,150 位訂閱、40 支影片。YouTube 公開數字，2026 年 11 月 23 日到 12 月 26 日。',
  ] as Bi,
};

export const VIDEOS = [
  { id: '9LHidQeS73c', img: 'yt-luxury-car', views: ['89,000+ views', '8.9 萬次觀看'], name: ['Buying a used luxury car, part 1', '二手豪車猴的一生（上）'] },
  { id: 'lwwH-dIjn98', img: 'yt-looking-rich', views: ['71,000+ views', '7.1 萬次觀看'], name: ['The man who had to look rich, part 1', '愛面子的89猴的一生（上）'] },
  { id: 'jUzUGpkiH1Y', img: 'yt-renting', views: ['62,000+ views', '6.2 萬次觀看'], name: ['Renting in Taipei, episode 1', '租屋仔的一生 EP1'] },
] as const;

export const HOW: { h: Bi; p: Bi }[] = [
  {
    h: ['I pick the story', '故事我決定'],
    p: ['Topic, outline, final script and the last cut all need my yes. AI helps with drafts and drawing.', '題目、大綱、定稿、成片都要我點頭。初稿和畫圖有 AI 幫忙。'],
  },
  {
    h: ['Code makes the video', '影片用程式做'],
    p: ['A script file becomes voices, timing and scenes, rendered in Remotion.', '一份劇本文字檔，轉成配音、時間軸和場景，用 Remotion 輸出。'],
  },
  {
    h: ['A checker stops bad ones', '有問題就擋下來'],
    p: ['Since December, episodes are checked before they render. Image generation has a daily limit, a cache and a log.', '十二月起，輸出前先自動檢查。生圖有每日上限、快取和紀錄。'],
  },
];

const NUTN =
  'https://phpweb4.nutn.edu.tw/ilt/wordpress/wp-content/uploads/2026/12/2026%E5%85%A8%E5%9C%8BAI%E5%B0%88%E9%A1%8C%E5%89%B5%E6%84%8F%E7%AB%B6%E8%B3%BD_%E5%BE%97%E7%8D%8E%E5%90%8D%E5%96%AE.pdf';

export const AWARDS: { rank: Bi; name: Bi; at: Bi; role: Bi; href?: string }[] = [
  {
    rank: ['1st place', '第 1 名'],
    name: ['Where does this shirt go next?', '這件衣服，下一次去哪裡？'],
    at: ['National AI Project Competition 2026, short film for Tainan Enterprises', '2026 全國 AI 專題創意競賽，台南企業命題微電影'],
    role: ['My teammate led production. I presented it at the final.', '隊友主責製作，我負責決賽上台報告。'],
    href: NUTN,
  },
  {
    rank: ['3rd place', '第 3 名'],
    name: ['Worktime Eye', '工時眼'],
    at: ['National AI Project Competition 2026, AI application for Fuyaju', '2026 全國 AI 專題創意競賽，富雅居命題 AI 應用'],
    role: ['My teammate built the system. I presented it at the final.', '隊友主責系統，我負責決賽上台報告。'],
    href: NUTN,
  },
  {
    rank: ['Silver', '銀獎'],
    name: ['DueMate', 'DueMate'],
    at: ['NCHU coding competition 2026, held within my university', '興程式競賽 2026 專業組，中興大學校內賽'],
    role: ['My teammate wrote the code. I tested it and presented it.', '隊友寫程式，我負責試用回饋和複賽報告。'],
    href: 'https://sites.google.com/view/2026nchu/award',
  },
  {
    rank: ['Finalist', '入圍決賽'],
    name: ['About Dad', '爸的事'],
    at: ['Ministry of Health and Welfare long-term care film contest, 2nd edition', '衛福部第二屆長照影音徵件'],
    role: ['A short film I made with AI. Results are due 31 December.', '我用 AI 做的短片，預計 12 月 31 日公布結果。'],
    // 不放連結：主辦的公開頁是投票頁，會先看到票數，不是入圍證明。
  },
];

export const WARDROBE = {
  title: ['290 people opened my wardrobe app', '290 個人<br>打開了我的衣櫃網站'] as Bi,
  what: [
    'PairThis reads today’s weather and picks an outfit from clothes you already own. No account needed.',
    'PairThis 搭這件：看今天的天氣，從你自己的衣服裡搭一套。不用註冊。',
  ] as Bi,
  stats: [
    { n: '290', l: ['visitors since October', '個訪客，十月到現在'] as Bi },
    { n: '50', l: ['used a feature or came back', '人用過功能或再回來'] as Bi },
  ],
  honest: [
    'Most of the visits I can trace came from Threads. In December almost nobody came.',
    '查得到來源的，大多是從 Threads 來的。十二月幾乎沒有人來。',
  ] as Bi,
};

export const TESTED = [
  {
    img: 'policy', href: 'https://policy-sandbox-ashen.vercel.app', cream: true,
    name: ['Policy Sandbox', '政策沙盤'] as Bi,
    p: [
      'Sixty simulated couriers. Change only the dispatch rule and the Gini goes from 0.188 to 0.255. 49 tests hold those numbers in place.',
      '六十個模擬外送員，只換派單規則，吉尼係數從 0.188 變成 0.255。49 條測試守著這些數字。',
    ] as Bi,
  },
  {
    img: 'oasis', href: 'https://oasis-green.onrender.com', cream: false,
    name: ['OASIS', 'OASIS 綠洲'] as Bi,
    p: [
      'A room-sharing platform on FastAPI and PostgreSQL, my sophomore final project. 65 automated tests.',
      '拼場共租平台，FastAPI＋PostgreSQL，大二期末專題。65 個自動化測試。',
    ] as Bi,
  },
];

export const MORE: { img: string; href: string; name: Bi; p: Bi }[] = [
  { img: 'es', href: 'https://miespanol.app', name: ['Mi Español', 'Mi Español'], p: ['Five minutes of spoken Spanish a day.', '每天開口講五分鐘西班牙文。'] },
  { img: 'mx5', href: 'https://dream-car-garage.chenchen931222.workers.dev', name: ['Dream Garage', '夢想車庫'], p: ['A 360° configurator for nine cars. One of them is mine.', '九台車的 360° 配置器，其中一台是真的。'] },
  { img: 'parking', href: 'https://parking-exhibit.vercel.app', name: ['Parking Lot as a Data Structure', '停車場即資料結構'], p: ['To get one car out you move four. A stack, a queue and a tree, in 3D.', '取一台車，先挪四台。堆疊、佇列、搜尋樹做成 3D 停車場。'] },
  { img: 'room', href: 'https://room-sepia.vercel.app', name: ['Room', '房間'], p: ['My actual room, as a scrolling index of things I’m working on.', '我的房間。往下滾，每件物品通向一個計畫。'] },
  { img: 'cpe', href: 'https://cpe49-trainer.vercel.app', name: ['CPE Trainer', 'CPE 衝刺站'], p: ['The 56-problem set for Taiwan’s CPE coding exam, solved line by line in Python.', '程式能力檢定 CPE56 選集，56 題都有逐行 Python 解法。'] },
];
