/**
 * 作品清單 —— 全站唯一的真相來源。
 *
 * 這一份同時餵給三個地方：
 *   1. 開場動畫的兩列縮圖膠捲
 *   2. 首頁的作品舞台（左右切換）
 *   3. /work 索引頁
 * 新增一個作品只要在這裡加一筆。
 *
 * 資料來源：G:\Projects\room\index.html 的 WORKS 陣列。
 * 原註記：「每一筆的網址都匿名連線驗證過、標題對得上才寫進來。」
 *
 * ⚠️ cover / still 目前全是 null —— 會渲染成打樣佔位框。
 *    把截圖丟進 public/media/ 之後，把路徑填進來即可，例如 '/media/mi-espanol.webp'。
 */

export type ProjectStatus = 'live' | 'wip' | 'private';

export interface Project {
  /** 網址用的識別碼，也是 mono 標註顯示的代號 */
  slug: string;
  /** 中文名 —— 巨型襯線顯示的那個 */
  name: string;
  /** 拉丁副標 —— mono 小字 */
  latin: string;
  /** 一句分類 */
  kind: string;
  /**
   * 舞台左側巨型襯線顯示的短名。
   *
   * 跟 name 分開，是因為索引頁要完整名稱（「OASIS 綠洲 探索空間」），
   * 而舞台上那個字級只放得下 4–6 個字。上限由「最長的一筆要放得進名字欄」反推。
   */
  short: string;
  /** 一句描述。全部取自站主自己寫的文案。 */
  desc: string;
  status: ProjectStatus;
  /** 上線網址。未上線為 null，不給假連結。 */
  href: string | null;
  year: number;
  tags: string[];
  /** 3:2 縮圖，給膠捲與索引列用。null = 顯示打樣框 */
  cover: string | null;
  /** 16:9 大圖／短片，給首頁舞台用。null = 顯示打樣框 */
  still: string | null;
  /** 之後補的專案影片（.mp4）。null = 舞台不顯示播放鍵 */
  video: string | null;
  /**
   * 受控分類詞彙 —— 底部篩選列直接吃這個欄位。
   * 只用這五個：建檔／展示／學習／分析／工具。
   * 不要再開新類別，除非新類別至少會有兩件作品；
   * 只篩出一件的選項不是篩選，是噪音。
   */
  cat: '建檔' | '展示' | '學習' | '分析' | '工具';
  /** 原始碼。公開 repo 才填，私有或沒有就不寫，不給死連結。 */
  repo?: string;
  /**
   * 首頁精選：有這欄的才上首頁，依 order 排。
   * 三句固定格式：它在問什麼／怎麼量／量出什麼。
   * 每句裡的數字都要點進去數得到，出處寫在各筆的註解。
   */
  pitch?: { order: number; ask: string; how: string; found: string };
}

export const PROJECTS: Project[] = [
  {
    slug: 'mi-espanol',
    name: 'Mi Español',
    latin: 'MI ESPANOL',
    kind: '西語學習網站',
    short: 'Mi Español',
    // 2026-12-14 實測 miespanol.app：導覽列 TABS 10 筆（11 月加了「考試」區）；
    // og:description 寫 14 個對話場景、362 張單字卡；口說辨識語言 es-MX。
    // 舊網址 mi-espanol-web.vercel.app 會 308 轉到這裡，直接連正本。
    // 「唯一打算拿出去賣的」拿掉：唱片架模板與衣櫃後來也走上賣的路，這句已經不成立。
    desc: '每天五分鐘的西班牙語自學站：十個分區、14 個對話場景、362 張單字卡，口說用語音辨識逐字比對。',
    status: 'live',
    href: 'https://miespanol.app',
    repo: 'https://github.com/Chen931222/mi-espanol-web',
    pitch: {
      order: 3,
      ask: '自學的人，能不能每天開口講五分鐘西班牙文？',
      // 計數記的是「開始」「做完」各被按了幾次（evAct('start'/'done') → /api/feedback），不是人數。
      how: '口說用瀏覽器語音辨識（es-MX）跟目標句逐字比對；站上有匿名計數，記下「開始」和「做完」各按了幾次。',
      found: '還在量。站已經上線、有自己的網域；人數夠了，再把數字寫上來。',
    },
    year: 2026,
    tags: ['學習', '產品', '導覽頁'],
    cover: null,
    still: null,
    video: null,
    cat: '學習',
  },
  {
    slug: 'dream-car-garage',
    name: '夢想車庫',
    latin: 'DREAM GARAGE',
    kind: '360 汽車配置器',
    short: '夢想車庫',
    // 2026-10-02 對過線上站：9 台（2026-10-01 拿掉 R350，授權不允許再散布）。
    // 模型來自 Sketchfab（CC BY／CC BY-NC-SA），不是我做的；我解掉的是「一個模型取代兩萬多張預拍圖」（外觀 22,176 種，2026-10-11 實算）與首頁的攝影棚渲染。
    desc: '九台車的 360° 配置器。一個 3D 模型取代兩萬多張預拍圖；首頁的轉盤是我在 Blender 攝影棚裡渲染的。',
    status: 'live',
    href: 'https://dream-car-garage.chenchen931222.workers.dev',
    year: 2026,
    tags: ['3D', 'WebGL', '展示'],
    cover: null,
    still: null,
    video: null,
    cat: '展示',
  },
  // 2026-07-29 撤下四件：
  //   書櫃（bookshelf）、唱片架（record-shelf）—— 版面語彙來自別人的站，
  //     不是自己想出來的東西，放在作品集裡等於拿別人的點子當自己的招牌。
  //   五層規劃系統（five-layer-plan）、Video-to-3D 立體快照（video-to-3d）。
  // 站都還在線上，只是不列為作品。素材（public/media/*）與錄影腳本都留著，
  // 要復原就把資料補回這裡。收錄的判準：這件裡面有沒有一個自己解掉的問題。
  {
    slug: 'wardrobe',
    // slug 沿用舊名：素材檔名跟著它走。
    // 2026-12-26 對過 pairthis.app：原本的衣物畫廊已經改成這個穿搭網站，
    // 舊網址 wardrobe-gallery.vercel.app 打開也是它，直接連正本。
    name: 'PairThis 搭這件',
    latin: 'PAIRTHIS',
    kind: '穿搭網站',
    short: 'PairThis',
    desc: '用你已有的衣服，照今天的天氣搭一套，告訴你為什麼。不用註冊，打一句「上課，不要外套」就重新挑。',
    status: 'live',
    href: 'https://pairthis.app',
    year: 2026,
    tags: ['產品', '穿搭', '天氣'],
    cover: null,
    still: null,
    video: null,
    cat: '工具',
  },
  {
    slug: 'cpe49',
    // 2026-12-26 對過線上題庫：CPE56 選集 14 類共 56 題，另留舊一星 49 題，兩份都有逐行 Python 解法。
    // 兩份題目有沒有重複沒對過，不要加總。
    name: 'CPE 衝刺站',
    latin: 'CPE TRAINER',
    kind: '程式檢定題庫',
    short: 'CPE 衝刺站',
    desc: '大學程式能力檢定的練習站：CPE56 選集 56 題，另有舊一星 49 題，每題附思路和逐行 Python 解法。',
    status: 'live',
    href: 'https://cpe49-trainer.vercel.app',
    year: 2026,
    tags: ['教學', 'Python', '題解'],
    cover: null,
    still: null,
    video: null,
    cat: '學習',
  },
  {
    slug: 'oasis',
    name: 'OASIS 綠洲 探索空間',
    latin: 'OASIS',
    kind: '拼場共租平台',
    short: 'OASIS 綠洲',
    // 文案取自站主自己寫的 README 第一段：「想用一個空間，但一個人租太貴。」
    // 2026-12-14 實數：repo HEAD 8b15d71 的 tests/ 四個檔共 65 個 test_ 函式；
    // GitHub Actions「Tests & Lint」對同一個 commit 跑過，結果 success。
    desc: '想用練團室但一個人租太貴——發起拼場，揪人、分攤、排程讓平台喬好。大二的期末專題，65 個測試、CI，一路做到上線。',
    status: 'live',
    href: 'https://oasis-green.onrender.com',
    repo: 'https://github.com/Chen931222/Oasis-green',
    pitch: {
      order: 2,
      ask: '想用練團室，但一個人租太貴。能不能讓平台幫忙揪人、分攤、排時間？',
      // CI 的 DATABASE_URL 設空字串、改用 SQLite 跑；workflow 只在推 main／develop 與對 main 的 PR 觸發。
      how: 'FastAPI＋PostgreSQL 寫後端，65 個自動化測試；每次推上 main，CI 用 SQLite 重跑一遍。',
      found: '大二期末專題，做到上線，不只是交作業。免費主機，第一次打開要等約 30 秒。',
    },
    year: 2026,
    tags: ['產品', '全端', '期末專題'],
    cover: null,
    still: null,
    video: null,
    cat: '工具',
  },
  {
    slug: 'policy-sandbox',
    name: '政策沙盤',
    latin: 'POLICY SANDBOX',
    kind: '可玩的論證',
    short: '政策沙盤',
    // 定位是「explorable explanation」：不是決策工具，是把論點做成可以親手驗證的展覽。
    // 2026-07-29 掛上時事：外送專法 7/21 上路，FIG.04 模擬「每單保底 45 元誰買單」。
    // 「剛上路」改「上路後」：專法 2026-07-21 施行，到年底已經不是剛上路。
    desc: '外送專法上路後：每單保底 45 元，誰買單？六十個會自己盤算的模擬外送員、校準到台灣真實數據——把「演算法就是一種重分配政策」做成看得見的證明。',
    status: 'live',
    href: 'https://policy-sandbox-ashen.vercel.app',
    repo: 'https://github.com/Chen931222/policy-sandbox',
    // 2026-12-14 實跑 node tests.mjs：49 PASS／0 FAIL。0.188 → 0.255 是 exhibit.html 的原文；
    // 0.146 是測試裡寫明「站上揭露的唯一例外」（不按個人差異加權時，衝效率反而比較平均）。
    pitch: {
      order: 1,
      ask: '同一群外送員、同樣的稅率，只換平台的派單規則，所得分配會差多少？',
      how: '60 個各自盤算的模擬外送員，校準到台灣數據；49 條測試把站上寫的每個數字釘住。',
      // 0.146 在線上 /methods（2 處），/exhibit 沒有 —— 所以寫「方法頁」，不寫「站上」。
      found: '吉尼係數從 0.188 升到 0.255。唯一的反例（0.146）也寫在方法頁，沒有藏起來。',
    },
    year: 2026,
    tags: ['模擬', '多智能體', '期末專題'],
    cover: null,
    still: null,
    video: null,
    cat: '分析',
  },
  {
    slug: 'parking-exhibit',
    // 2026-09-29 改名（站主決定）：舊名 08-22 起全面停用，
    // 新名跟停車場站自己的 <title> 與 README 一致。舞台大字放不下八個字，短名另取。
    name: '停車場即資料結構',
    latin: 'PARKING RECORDS',
    kind: '3D 資料結構展覽',
    short: '停車場',
    // 與政策沙盤同一個簽名：把看不見的規則做成看得見的後果。
    // 引擎忠於大二資料結構期末的 Python（堆疊×2＋佇列＋BST），挪車數即時真算。
    desc: '取一台停在巷子深處的車，得先挪開前面四台。大二資料結構期末的停車場系統，改造成 3D 夜間停車場：自動導覽演完挪車之舞，再讓你親手取車，看堆疊與平面車位的帳單即時分流。',
    status: 'live',
    href: 'https://parking-exhibit.vercel.app',
    year: 2026,
    tags: ['3D', '資料結構', '期末專題'],
    cover: null,
    still: null,
    video: null,
    cat: '展示',
  },
  {
    slug: 'room',
    name: '房間',
    latin: 'THE ROOM',
    kind: '房間即索引',
    short: '房間',
    desc: '每一件物件通向一個正在進行的計畫。滾動就是鏡頭在房間裡走一遍。',
    status: 'live',
    // 2026-08-02 換網址：room-pitch 的部署被刪了（進站變 Vercel 404），
    // room-sepia 是同一個站還活著的那份。內容一致，錄影與縮圖不用重錄。
    href: 'https://room-sepia.vercel.app',
    year: 2026,
    tags: ['入口', '影像', '滾動敘事'],
    cover: null,
    still: null,
    video: null,
    cat: '展示',
  },
  // LangAlpha 2026-08-06 撤下（站主指示：底子是別人的，不列為作品）——
  // 跟書櫃、唱片架同一條收錄判準：這件裡面有沒有一個自己解掉的問題。
  // 它本來就沒上線（href: null）、沒有任何素材，撤掉不留孤兒檔案。
  // 第二大腦（second-brain）2026-07-29 移出作品清單：它不是一件作品，是做出所有作品的
  // 方法，而且點不進去（不公開）。現在它有自己的一頁 /method，講的比一格輪播多得多。
];

/**
 * 底部篩選列的選項：從實際資料統計，不是寫死的清單。
 * 舞台與 /work 都吃同一批作品 —— SLIDER 與 LIST 是同一份東西的兩種看法，
 * 不是兩份不同的清單。
 */
export const CATS = (() => {
  const m = new Map<string, number>();
  for (const p of PROJECTS) m.set(p.cat, (m.get(p.cat) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([cat, n]) => ({ cat, n }));
})();

/** 統計 —— 頁面上顯示的數字都從這裡算，不寫死 */
export const STATS = {
  total: PROJECTS.length,
  live: PROJECTS.filter((p) => p.status === 'live').length,
  wip: PROJECTS.filter((p) => p.status !== 'live').length,
};

/** 站主自己寫下的原則，附出處。取自 G:\Vault。 */
export const CREED = [
  { q: '要印刷品的質感，不要螢幕的炫技。', src: '網站開發 · 核心風格定義' },
  { q: '及格線是「陌生人願意掏錢」。', src: '關於我 · 自我要求' },
  { q: '先去找現成的輪子，再魔改。', src: '網站開發 · 工程原則' },
  { q: '一次性的成功要鑄造成可複用資產。', src: '網站開發 · 工程原則' },
];

/** 工具鏈 */
export const STACK = [
  'Claude Code',
  'Codex',
  'Typeless 語音輸入',
  'Obsidian',
  'Astro',
  'GSAP',
  'Vercel',
  'Cloudflare Workers',
];
