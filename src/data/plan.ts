/**
 * 2027 年的計畫：首頁「目前正在努力」和 /2027 共用。
 *
 * 來源是站主自己的「2027 證照與競賽總表」（claude.ai 的私人頁，外人打不開，所以在站上重做一份）。
 * 2026-12-27 站主要求整份搬過來，所以段落和順序都跟總表一樣；總表改了，這裡要跟著改。
 * ⚠️ 這些是計畫，不是成績。考完把結果寫進 CERTS，不要讓「打算考」看起來像「考過了」。
 * 日期 2026-12-26 對過 CPE 與 iPAS 官網；DELE 台灣頁寫 11/14（六），但那天是週日，用官方行事曆的 11/13（六）。
 * est: true 是 2027 年還沒公布、照 2026 年推的，頁面上一律標出來。
 * 沒搬：報名截止雷達（私人頁，外人打不開）、日曆待整理那條、和隊友的比賽工作台。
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

export type Link = { t: Bi; href: string };
export type Card = { name: Bi; big: Bi; note: Bi; rows: [Bi, Bi][]; links: Link[] };
export type Note = { name: Bi; state: Bi; main?: boolean; p: Bi[]; links?: Link[] };

/** 時間軸。bars 是報名期間（沙崙和 AIS3 是準備、上課），dots 是考試；alt 是備案。 */
export const LANES: { name: Bi; sub: Bi; est?: boolean; bars: [D, D][]; dots: { d: D; t: Bi; alt?: boolean }[] }[] = [
  {
    name: ['CPE', 'CPE'], sub: ['Goal: 3 problems', '目標 3 題'],
    bars: [[[3, 9], [3, 19]], [[5, 11], [5, 21]]],
    dots: [{ d: [3, 23], t: ['23 Mar', '3/23'] }, { d: [5, 25], t: ['25 May', '備案 5/25'], alt: true }],
  },
  {
    name: ['iPAS security', 'iPAS 資安工程師'], sub: ['Junior, then intermediate', '初級，再接中級'],
    bars: [[[2, 15], [4, 13]], [[5, 20], [7, 7]]],
    dots: [{ d: [5, 22], t: ['22 May', '初級 5/22'] }, { d: [8, 21], t: ['21 Aug', '中級 8/21'] }],
  },
  {
    name: ['DELE A2', 'DELE A2'], sub: ['In Taipei', '台北考場'],
    bars: [[[5, 31], [9, 29]]],
    dots: [{ d: [11, 13], t: ['13 Nov', '11/13'] }],
  },
  {
    name: ['Shalun contest', '沙崙資安新秀'], sub: ['Prepare, then build', '備賽、做專題'], est: true,
    bars: [[[4, 19], [5, 14]], [[6, 14], [8, 31]]],
    dots: [{ d: [5, 14], t: ['entry ~14 May', '交件約 5/14'] }, { d: [9, 10], t: ['fair ~10 Sep', '媒合會約 9/10'] }],
  },
  {
    name: ['AIS3', 'AIS3'], sub: ['Sign-up, exam, course', '報名、考試、課程'], est: true,
    bars: [[[4, 14], [5, 2]], [[7, 20], [7, 26]]],
    dots: [{ d: [5, 16], t: ['~16 May', '約 5/16'] }],
  },
];

/** 日期表。exam：考試；其餘是報名或要做的事。 */
export const DATES: { from: D; to?: D; t: Bi; exam?: boolean; est?: boolean }[] = [
  { from: [1, 4], to: [1, 8], t: ['Shalun: ask my department if a security topic can be my graduation project', '沙崙：問系上，畢業專題能不能做資安題目'] },
  { from: [2, 15], t: ['iPAS junior sign-up opens. Sign up for both papers that day, Taichung', 'iPAS 初級開放報名，當天就報兩科，考區選台中'] },
  { from: [3, 9], to: [3, 19], t: ['CPE sign-up (opens 14:25, closes 18:00 on the last day)', 'CPE 報名（3/9 14:25 開始，3/19 18:00 截止）'] },
  { from: [3, 23], t: ['CPE exam', 'CPE 考試'], exam: true },
  { from: [4, 13], t: ['iPAS junior sign-up closes at noon', 'iPAS 初級報名截止，中午 12:00'] },
  { from: [4, 14], to: [5, 2], t: ['AIS3 entrance exam sign-up, only if I solve 3 on CPE', 'AIS3 Pre-exam 報名，CPE 過 3 題才報'], est: true },
  { from: [5, 10], to: [5, 14], t: ['Shalun: hand in the entry', '沙崙交報名文件'], est: true },
  { from: [5, 11], to: [5, 21], t: ['CPE backup sign-up, only if March goes badly', 'CPE 備案場報名，3/23 沒過才要'] },
  { from: [5, 20], to: [7, 7], t: ['iPAS intermediate sign-up (closes at noon, also the refund deadline)', 'iPAS 中級報名（7/7 中午 12:00 截止，也是退費期限）'] },
  { from: [5, 22], t: ['iPAS junior exam', 'iPAS 初級考試'], exam: true },
  { from: [5, 25], t: ['CPE backup exam, only if March goes badly', 'CPE 備案場考試，3/23 沒過才要'], exam: true },
  { from: [5, 31], to: [9, 29], t: ['DELE A2 sign-up (opens 14:00, closes early if full)', 'DELE A2 報名（5/31 14:00 開始，名額滿就關）'] },
  { from: [6, 14], to: [8, 31], t: ['Shalun: build the project, if selected', '沙崙做專題，入選才要'], est: true },
  { from: [8, 21], t: ['iPAS intermediate exam', 'iPAS 中級考試'], exam: true },
  { from: [9, 10], t: ['Shalun talent fair', '沙崙人才媒合會'], est: true },
  { from: [11, 13], t: ['DELE A2 exam, Taipei', 'DELE A2 考試，台北'], exam: true },
];

/** 每段時間怎麼分，百分比。 */
export const SPLIT: { t: Bi; parts: { k: 'cpe' | 'ipas' | 'es'; t: Bi; n: number }[] }[] = [
  { t: ['Now to 23 March', '現在到 3/23'], parts: [{ k: 'cpe', t: ['CPE', 'CPE'], n: 50 }, { k: 'es', t: ['Spanish', '西文'], n: 30 }, { k: 'ipas', t: ['iPAS', 'iPAS'], n: 20 }] },
  { t: ['24 March to 22 May', '3/24 到 5/22'], parts: [{ k: 'ipas', t: ['iPAS junior', 'iPAS 初級'], n: 50 }, { k: 'es', t: ['Spanish', '西文'], n: 35 }, { k: 'cpe', t: ['CPE', 'CPE'], n: 15 }] },
  { t: ['24 May to 21 August', '5/24 到 8/21'], parts: [{ k: 'ipas', t: ['iPAS intermediate', 'iPAS 中級'], n: 55 }, { k: 'es', t: ['Spanish', '西文'], n: 45 }] },
  { t: ['22 August to 13 November', '8/22 到 11/13'], parts: [{ k: 'es', t: ['Spanish', '西文'], n: 100 }] },
];

const IPAS_SIGNUP: Link = { t: ['Official site', '官網報名'], href: 'https://ipd.nat.gov.tw/ipas/certification/ISE/exam-registration' };
const PASS: Bi = ['Pass', '及格'], FORM: Bi = ['Format', '形式'], FEE: Bi = ['Fee', '費用'], KEY: Bi = ['Focus', '重點'];
const GET: Bi = ['You get', '拿到'], IN: Bi = ['Covers', '內容'], PRE: Bi = ['Needs', '先備'], WHEN: Bi = ['When', '什麼時候'], MAKE: Bi = ['I make', '做出什麼'], WARN: Bi = ['Note', '注意'];

export const CERTS: Card[] = [
  {
    name: ['CPE, college programming exam', 'CPE 大學程式能力檢定'], big: ['23 March', '3/23（二）'], note: ['backup 25 May', '備案 5/25（二）'],
    rows: [
      [['Goal', '目標'], ['Solve 3 problems, grade A-', '答對 3 題，等級是 A- 進階級']],
      [FORM, ['7 problems in 3 hours on a computer. Python allowed, no notes', '3 小時 7 題上機，可以用 Python，不能帶資料']],
      [FEE, ['Free for college students', '大專在學生免費']],
      [KEY, ['From 2027 one problem always comes from the CPE56 set, so I learn those 56 first', '2027 年起每場固定一題出自 CPE56 選集，先把那 56 題練熟']],
    ],
    links: [{ t: ['CPE Trainer', 'CPE 衝刺站'], href: SITES.cpe }, { t: ['Official site', '官網報名'], href: 'https://cpe.mcu.edu.tw/' }],
  },
  {
    name: ['iPAS Information Security Engineer, junior', 'iPAS 資安工程師初級'], big: ['22 May', '5/22（六）'], note: ['Taichung', '考區選台中'],
    rows: [
      [PASS, ['Average 70 over two papers, at least 60 on each', '兩科平均 70，每科不低於 60']],
      [FORM, ['Two papers, 50 multiple-choice questions and 75 minutes each', '兩科各 50 題單選，各 75 分鐘']],
      [FEE, ['NT$800 a paper for first-timers (2026)', '新考生 800 元／科（2026 年）']],
      [KEY, ['Questions rarely repeat, topics always do. Most are now written as scenarios', '原題很少重複，考點一直重複；題目多半改成情境題']],
    ],
    links: [{ t: ['iPAS study site', 'iPAS 讀書站'], href: SITES.ipas }, IPAS_SIGNUP],
  },
  {
    name: ['iPAS Information Security Engineer, intermediate', 'iPAS 資安工程師中級'], big: ['21 August', '8/21（六）'], note: ['Taichung', '考區選台中'],
    rows: [
      [PASS, ['70 on each of the two papers', '兩科各自都要 70']],
      [FORM, ['Two papers, 40 questions and 90 minutes each, with multiple-answer and scenario sets', '兩科各 40 題，各 90 分鐘，有複選和情境題組']],
      [FEE, ['NT$700 a paper after passing any iPAS exam (2026)', '考過任一 iPAS 的考生 700 元／科（2026 年）']],
      [KEY, ['The government list of security certificates has this level, not the junior one. This is the one that counts', '官方清單上有中級，沒有初級，所以這張才是資安履歷的主力']],
    ],
    links: [{ t: ['iPAS study site', 'iPAS 讀書站'], href: SITES.ipas }, IPAS_SIGNUP],
  },
  {
    name: ['DELE A2 Spanish', 'DELE A2 西班牙文'], big: ['13 November', '11/13（六）'], note: ['Taipei', '台北'],
    rows: [
      [PASS, ['30 out of 50 in both halves: reading with writing, listening with speaking', '閱讀加寫作、聽力加口說，兩組各要 30／50']],
      [FORM, ['Reading 60 minutes, listening 40, writing 45, plus speaking', '閱讀 60 分、聽力 40 分、寫作 45 分，另有口說']],
      [FEE, ['About NT$3,325, bank transfer only, no refunds', '約 NT$3,325，只收轉帳，繳了不退']],
      [KEY, ['Mock exam first. I pay only after passing half of reading and listening', '繳費前先做模擬，閱讀和聽力都過半再報']],
    ],
    links: [
      { t: ['Mi Español', 'Mi Español'], href: SITES.es },
      { t: ['Ruta A2', 'Ruta A2 路線'], href: SITES.ruta },
      { t: ['Official dates', '官網場次'], href: 'https://dele.com.tw/%e5%a0%b4%e6%ac%a1%e8%88%87%e8%b2%bb%e7%94%a8/' },
    ],
  },
];

export const OFFICIAL_LIST = 'https://moda.gov.tw/ACS/laws/certificates/676';

export const OTHER_CERTS: Note[] = [
  {
    name: ['Google Cybersecurity (Coursera)', 'Google Cybersecurity（Coursera）'], state: ['On hold', '先保留'],
    p: [[
      'A course certificate, not an exam. US$49 a month for about 134 hours, too much for one month. Financial aid covers up to 75%. I will ask my university about free Google seats first, and wait until after 13 November.',
      '修課證明，不是考試。US$49／月，課程約 134 小時，一個月很難刷完。助學金最多折 75%，不能全免。先問興大教發中心有沒有 Google 提供的免費帳號，要讀也等 11/13 之後。',
    ]],
    links: [{ t: ['Course page', '課程頁'], href: 'https://www.coursera.org/professional-certificates/google-cybersecurity' }],
  },
  { name: ['ISC2 CC', 'ISC2 CC'], state: ['No', '不考'], p: [['Not on the official list, and it overlaps with iPAS junior. US$199, then US$50 a year.', '不在官方清單上，內容和 iPAS 初級重疊。考試 US$199，之後每年 US$50。']] },
  { name: ['CompTIA Security+', 'CompTIA Security+'], state: ['Maybe later', '之後再看'], p: [['On the official list. A better international entry certificate than CC. I have not checked the fee yet.', '在官方清單上。想多一張國際入門證照的話，比 CC 適合。費用還沒查。']] },
  { name: ['CEH', 'CEH'], state: ['Not in 2027', '2027 不排'], p: [['On the official list. iPAS intermediate comes first.', '在官方清單上。先把 iPAS 中級考過再說。']] },
  { name: ['OSCP', 'OSCP'], state: ['Not in 2027', '2027 不排'], p: [['On the official list. Only needed for penetration testing, and much harder.', '在官方清單上。想走滲透測試才需要，難度高很多。']] },
  { name: ['AWS Cloud Practitioner, SAA', 'AWS Cloud Practitioner、SAA'], state: ['No', '不考'], p: [['No AWS certificate is on the official security list, so I decided to skip SAA.', '官方資安清單上找不到 AWS 的證照，SAA 也決定不考。']] },
];

export const CONTESTS: Note[] = [
  {
    name: ['Shalun cybersecurity contest', '沙崙資安新秀大賽'], state: ['Preparing', '要準備'], main: true,
    p: [
      [
        'Teams of second-year students and up build a security project. In 2026 entries closed on 15 May at noon, projects finished in late August, and the talent fair was on 11 September in Tainan. The first round is on paper: originality 40%, potential 30%, scalability 25%, fit with the theme 5%.',
        '大二以上組隊做資安專題。2026 年 5/15 中午截止報名，8 月底完成專題，9/11 在台南歸仁辦人才媒合會。初賽看書面：創新性 40%、發展性 30%、擴充性 25%、主題連結性 5%。',
      ],
      [
        'Sharing one topic with my graduation project would save the most work, so I ask my department in the week of 4 January. On 7 July I check progress. If I am more than half behind, I choose between this and iPAS intermediate.',
        '能跟畢業專題共用一個題目最省力，所以 1/4 那週先問系上。7/7 檢查進度，落後一半以上就在專題和 iPAS 中級之間選一個。',
      ],
    ],
    links: [{ t: ['2026 announcement', '2026 徵件公告'], href: 'https://news.stust.edu.tw/id/93494' }, { t: ['2026 talent fair', '2026 媒合會公告'], href: 'https://news.stust.edu.tw/id/95638' }],
  },
  {
    name: ['AIS3 summer security course', 'AIS3 資安暑期課程'], state: ['Depends on CPE', '看 CPE 結果'],
    p: [
      [
        'A free summer course with an entrance exam. In 2026: sign-up 14 April to 2 May, exam 16 to 18 May, course 20 to 26 July. MyFirstCTF, the beginners’ contest, took sign-ups 1 to 19 April and ran on 16 May.',
        '免費的暑期課程，要先考 Pre-exam。2026 年報名 4/14–5/2，考試 5/16–5/18，課程 7/20–7/26；新手賽 MyFirstCTF 報名 4/1–4/19，5/16 比賽。',
      ],
      ['If I solve 3 on 23 March, I sign up for the experience. If not, I skip it and prepare for 25 May.', '3/23 CPE 過 3 題就報名當體驗，沒過就跳過，專心準備 5/25 的備案。'],
    ],
    links: [{ t: ['AIS3', 'AIS3 官網'], href: 'https://ais3.org/' }, { t: ['MyFirstCTF', 'MyFirstCTF'], href: 'https://ais3.org/mfctf/' }],
  },
  {
    name: ['National Skills Competition', '全國技能競賽'], state: ['Not this round', '這屆不報'],
    p: [
      [
        'Sign-up for the 57th round closed on 7 December 2026, and the regionals on 22 to 27 March clash with CPE. Cybersecurity and cloud computing are separate trades. Cybersecurity has an age limit, and I could not find the one for this round.',
        '第 57 屆報名 2026/11/24–12/7 已經截止，分區賽 2027/3/22–3/27 也撞到 CPE。網路安全和雲端運算是兩個不同職類，網路安全有年齡限制，第 57 屆的年齡線沒查到。',
      ],
      ['For the 58th, going by the last two rounds, sign-up should run from late November to mid-December 2027.', '想報第 58 屆的話，照前兩屆推，報名大約在 2027 年 11 月底到 12 月中。'],
    ],
    links: [{ t: ['Official site', '技能競賽官網'], href: 'https://worldskillstw.wdasec.gov.tw/' }, { t: ['My cloud notes', '我的雲端運算備賽講義'], href: SITES.cloud }],
  },
  {
    name: ['DEVCORE security scholarship', 'DEVCORE 全國資安獎學金'], state: ['Once I have results', '有成果再申請'],
    p: [
      ['Ten people a year, NT$20,000 each, for security research or contest results. In 2026 it opened on 7 September and closed on 11 October.', '每年 10 名，每名 2 萬元，要有資安研究或比賽成果。2026 年 9/7 公告，10/11 截止。'],
      ['A finished Shalun project could be the result I apply with.', '沙崙的專題做完，剛好可以拿來當申請的成果。'],
    ],
    links: [{ t: ['2026 announcement', '2026 申請公告'], href: 'https://devco.re/blog/2026/09/07/2026-devcore-cybersecurity-scholarship-application-opens/' }],
  },
  {
    name: ['Government cyber drill, attack team', '行政院攻防演練攻擊手'], state: ['Invitation only', '不能自己報名'],
    p: [
      ['Not an open contest. People are invited and must pass a test.', '這不是公開比賽，是受邀遴選，通過測試才能加入。'],
      ['What I found dates from 2019 to 2021, so it may work differently now.', '查到的資料是 2019–2021 年的，現在的做法可能不同。'],
    ],
  },
];

export const COURSES: Card[] = [
  {
    name: ['Hugging Face Agents Course', 'Hugging Face Agents Course'], big: ['First pick', '優先做'], note: ['free, no deadline', '免費，沒有截止日'],
    rows: [
      [GET, ['Two certificates. 80% on the Unit 1 quiz earns the basic one. One use-case assignment and over 30% on the final project earn the full one', '兩張證書。第 1 章測驗 80% 拿基礎證書；再做一個應用作業，期末專題超過 30% 拿完課證書']],
      [['Time', '時間'], ['4 units, one a week at 3 to 4 hours', '正課 4 章，官方建議一章排一週，每週 3–4 小時']],
      [IN, ['smolagents, LangGraph and LlamaIndex. The final is an agent that answers 20 questions', 'smolagents、LangGraph、LlamaIndex，期末自己做一個 agent 答 20 題']],
      [WHEN, ['Unit 1 in one week of the winter break. The other three after iPAS on 21 August', '第 1 章挑寒假一週做完。後面 3 章等 8/21 iPAS 中級考完']],
      [MAKE, ['The final has to be public code, so it can go in this portfolio. I can also connect tool calling to my LINE bot', '期末的程式要公開，可以直接當作品。也可以把學到的工具呼叫接到我的 LINE bot']],
    ],
    links: [{ t: ['Start the course', '開始上課'], href: 'https://huggingface.co/learn/agents-course/unit0/introduction' }, { t: ['Certificate rules', '證書領取說明'], href: 'https://huggingface.co/learn/agents-course/unit4/get-your-certificate' }],
  },
  {
    name: ['Hugging Face Computer Vision', 'Hugging Face 電腦視覺課'], big: ['For my barcode project', '條碼專題用'], note: ['free, no certificate', '免費，沒有證書'],
    rows: [
      [GET, ['Skills only. The course says it gives no certificate for now', '只有技能，官方寫明目前不發證書']],
      [['Read', '讀哪裡'], ['Only object detection in Unit 6, not all 13 units', '第 6 單元的物件偵測就好，不用整門 13 個單元上完']],
      [PRE, ['Python and a little neural network background', '會 Python，懂一點神經網路']],
      [WHEN, ['The week I train the barcode model', '要訓練條碼模型的那一週']],
      [MAKE, ['A YOLO12 model that finds barcodes', '找出條碼的 YOLO12 模型']],
    ],
    links: [{ t: ['Object detection unit', '物件偵測那一課'], href: 'https://huggingface.co/learn/computer-vision-course/unit6/basic-cv-tasks/object_detection' }, { t: ['Course home', '課程首頁'], href: 'https://huggingface.co/learn/computer-vision-course/unit0/welcome/welcome' }],
  },
  {
    name: ['Kaggle Advanced SQL', 'Kaggle Advanced SQL'], big: ['When I have time', '有空再做'], note: ['free, about 4 hours', '免費，約 4 小時'],
    rows: [
      [GET, ['A completion certificate. The skill matters more', '完課證書，份量不重，重點是技能']],
      [IN, ['JOIN and UNION, analytic functions, nested data and query speed, in BigQuery', 'JOIN 和 UNION、分析函數、巢狀資料、查詢效能，用 BigQuery']],
      [PRE, ['Kaggle’s Intro to SQL', '接在 Kaggle 的 Intro to SQL 後面']],
      [WHEN, ['A weekend after CPE on 23 March', '3/23 CPE 考完後，找一個週末']],
      [WARN, ['Marked Legacy: no longer maintained, so exercises may break', '標成 Legacy：不再維護，練習可能因套件過舊而出錯']],
    ],
    links: [{ t: ['Course page', '課程頁'], href: 'https://www.kaggle.com/learn/advanced-sql' }],
  },
  {
    name: ['Kaggle Feature Engineering', 'Kaggle Feature Engineering'], big: ['When I need it', '用到再做'], note: ['free, about 5 hours', '免費，約 5 小時'],
    rows: [
      [GET, ['A completion certificate. The skill matters more', '完課證書，份量不重，重點是技能']],
      [IN, ['Mutual information, new features, K-Means, PCA, target encoding', '互資訊、造特徵、K-Means、PCA、目標編碼']],
      [PRE, ['Kaggle’s Intermediate Machine Learning', '接在 Kaggle 的 Intermediate Machine Learning 後面']],
      [WHEN, ['When I get a prediction problem on tables. The barcode project is images', '接到表格資料的預測題目時。條碼專題是影像，用不到']],
      [WARN, ['Also marked Legacy, no longer maintained', '也標成 Legacy，不再維護']],
    ],
    links: [{ t: ['Course page', '課程頁'], href: 'https://www.kaggle.com/learn/feature-engineering' }],
  },
];

export const OTHER_COURSES: Note[] = [
  {
    name: ['AWS AI Practitioner', 'AWS AI Practitioner'], state: ['Not paying yet', '先不花錢'],
    p: [[
      'US$100, 65 questions in 90 minutes, 700 out of 1,000 to pass, valid for 3 years. It tests AWS services and concepts, not building models, so it adds little to a security CV. My pick only if I want one paid AI certificate.',
      'US$100，65 題、90 分鐘，1,000 分要 700 分，有繁體中文，效期 3 年。真的要花錢考一張 AI 證照才選它；它考 AWS 的 AI 服務和觀念，不考寫模型，對資安履歷幫助不大。',
    ]],
    links: [{ t: ['Official page', '官方頁'], href: 'https://aws.amazon.com/certification/certified-ai-practitioner/' }],
  },
  { name: ['Kaggle Computer Vision', 'Kaggle Computer Vision'], state: ['Gone', '不能做了'], p: [['The course page was missing on 26 December 2026. I use the Hugging Face unit instead.', '2026/12/26 課程頁顯示找不到，課程清單上也沒有。改讀上面的 Hugging Face 物件偵測。']] },
  {
    name: ['Kaggle 5-Day AI Agents', 'Kaggle 5-Day AI Agents'], state: ['Backup', '備案'],
    p: [[
      'Google’s free self-paced version: tools, MCP, memory, evaluation and deployment. No certificate mentioned. It overlaps with the Agents Course, so I do one of the two.',
      'Google 出的免費自學版，教工具、MCP、記憶、評估和部署，頁面沒提到證書。跟 Agents Course 重疊，二選一就好；要先用手機驗證 Kaggle 帳號。',
    ]],
    links: [{ t: ['Course page', '課程頁'], href: 'https://www.kaggle.com/learn-guide/5-day-agents' }],
  },
  { name: ['Kaggle Python, Pandas, Intro to ML', 'Kaggle Python、Pandas、Intro to ML'], state: ['Skip', '跳過'], p: [['I know most of it already, and the certificates carry little weight.', '大多已經會了，證書也沒什麼份量。']] },
];

export const MY_SITES: { name: Bi; p: Bi; href: string }[] = [
  { name: ['iPAS study site', 'iPAS 讀書站'], p: ['Notes, a weekly plan, practice, and 1,969 past questions sorted by topic.', '筆記、週計畫、練習題，加上 110–115 年考古題 1,969 題，可以按考點練。'], href: SITES.ipas },
  { name: ['CPE Trainer', 'CPE 衝刺站'], p: ['How to think through each problem, with line-by-line Python and a last-minute mode.', '一星題的思路和逐行 Python 解法，有備考模式和考前衝刺。'], href: SITES.cpe },
  { name: ['Mi Español', 'Mi Español'], p: ['Five minutes of Spanish a day: grammar, words, dialogue, dictation and A2 mock exams.', '每天五分鐘西班牙文：文法、單字、對話、聽寫和 A2 模擬考。'], href: SITES.es },
  { name: ['Ruta A2', 'Ruta A2'], p: ['From Taichung to the DELE A2 exam: dates, sign-up steps and weekly work.', '從台中去考 DELE A2 的路線：場次、報名流程、每週作業。'], href: SITES.ruta },
  { name: ['Cloud computing notes', '雲端運算備賽講義'], p: ['Weekly notes for the National Skills Competition and AWS SAA. Not needed in 2027.', '全國技能競賽雲端運算和 AWS SAA 的分週講義。2027 年先不用。'], href: SITES.cloud },
  { name: ['Insurance exam questions', '保險證照題庫'], p: ['Question bank and a notebook of wrong answers for insurance licences. Not security, kept here too.', '保險證照的題庫、錯題本和錯題重點。跟資安無關，一起收在這裡。'], href: 'https://insurance-exam-review.vercel.app' },
];

export const UNSURE: Bi[] = [
  ['The 2027 dates for Shalun and AIS3 are not out. This page uses the 2026 dates or estimates from them.', '沙崙資安新秀、AIS3 的 2027 日期都還沒公布，頁面上的是 2026 年的日期或照它推的。'],
  ['iPAS fees, pass marks and times come from the 2026 guide. The 2027 sign-up page decides.', 'iPAS 的費用、及格標準和考試時段出自 2026 年簡章，2027 年以報名頁為準。'],
  ['The DELE A2 fee is my reading of the price table, whose level headings are images.', 'DELE A2 的費用 NT$3,325 是照費用表順序推定的，表上的級別標題是圖片。'],
  ['The DELE Taiwan page says Saturday 14 November, but that is a Sunday. I use Saturday 13 November from the official calendar.', 'DELE 台灣頁把 11 月場寫成「11/14（六）」，但那天是週日，這裡用官方行事曆的 11/13（六）。'],
  ['The Hugging Face certificate page opened on 26 December 2026, but I have not claimed one yet.', 'Hugging Face 的證書領取頁 2026/12/26 打得開，但還沒實際領過。'],
];
