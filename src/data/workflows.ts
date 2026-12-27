/** /workflows 的內容。流程改了就改這裡；updated 一起改。[英文, 中文] */
import type { Bi } from './home';

export const UPDATED = '2026-12-28';

export interface Step {
  t: Bi;
  /** 這一步停下來等本人 */
  stop?: boolean;
}
export interface Flow {
  id: string;
  name: Bi;
  state: Bi;
  /** 已經實際用過 */
  used?: boolean;
  when: Bi;
  /** 直接複製去用的句子 */
  say: string[];
  steps: Step[];
  notes: Bi[];
}

export const FLOWS: Flow[] = [
  {
    id: 'scout',
    name: ['Find a contest', '找比賽'],
    state: ['In use', '用過'],
    used: true,
    when: ['I have not picked a contest yet.', '還沒選定要做哪一場。'],
    say: ['幫我找下一場比賽', '/contest-scout'],
    steps: [
      { t: ['Scan open contests, in Taiwan and abroad', '掃國內外還開著的比賽'] },
      { t: ['Read each organiser’s own rules', '每場都讀主辦的規則原文'] },
      { t: ['A script removes the ones I cannot enter', '用腳本擋掉不合條件的'] },
      { t: ['A second AI looks for problems', '另一個 AI 專門挑錯'] },
      { t: ['I pick one', '我選一場'], stop: true },
    ],
    notes: [['It stops once I pick. The next workflow takes over.', '選定就停，後面交給「做比賽」。']],
  },
  {
    id: 'contest',
    name: ['Enter a contest', '做比賽'],
    state: ['Ready, no full run yet', '裝好了，還沒完整跑過'],
    when: ['A contest is picked. Also for “did I submit it?” and “where else can this go?”', '已經選好一場，或想問交了沒、這件作品還能投哪裡。'],
    say: ['做〔比賽名稱〕', '〔作品〕還能投哪些比賽？', '/contest-run'],
    steps: [
      { t: ['Read the rules and scoring', '讀規則和評分表'] },
      { t: ['Market research: real people, in their own words', '市場調查：找真人自己說的話'] },
      { t: ['Study past winners', '看得獎作品'] },
      { t: ['Choose the idea', '選題'], stop: true },
      { t: ['Build it, first impression first', '做作品，先做評審第一眼看到的'] },
      { t: ['Mock judging, two rounds at most', '模擬評審，最多兩輪'] },
      { t: ['I check the finished work', '我看成品'], stop: true },
      { t: ['I submit it', '我按送出'], stop: true },
      { t: ['Track the result', '追結果'] },
      { t: ['Take the same research to the next contest', '同一份調查延伸到下一場'] },
    ],
    notes: [
      ['No real demand, no build, unless I say go ahead.', '市場調查沒過就不做，除非我說照做。'],
      ['Check whether the licence stops me from reusing the work.', '先看授權會不會把作品鎖死，不能再投別場。'],
    ],
  },
  {
    id: 'idea',
    name: ['Think of something new', '憑空想題目'],
    state: ['Ready, not run yet', '裝好了，還沒跑過'],
    when: ['No topic, no contest. I just want something new to make.', '沒有主題也沒有比賽，只是想做個新東西。'],
    say: ['幫我想一個新的主題', '/idea-roam'],
    steps: [
      { t: ['Wander: ten small surprises from at least three places', '逛：從三個以上的地方記十件意外的小事'] },
      { t: ['Imagine freely, keep four', '放開想，留四個'] },
      { t: ['Only now check the market', '這時才查市場'] },
      { t: ['Grow one, and I say yes or swap', '養大一個，我說做或換'], stop: true },
    ],
    notes: [['Old notes stay closed while imagining, so ideas do not circle back to old work.', '想的時候不開舊筆記，才不會又繞回以前的東西。']],
  },
  {
    id: 'extend',
    name: ['Extend an old project', '延伸舊作品'],
    state: ['Ready', '裝好了'],
    when: ['I name a project and ask what else it could become.', '點名一件做過的作品，問它還能變成什麼。'],
    say: ['〔作品〕還能變成什麼？', '/effect-transplant'],
    steps: [
      { t: ['Write what it changes for people, not what it does', '寫它讓人有什麼不一樣，不寫功能'] },
      { t: ['Find who lacks that most', '找最缺這個效果的人'] },
      { t: ['Change one thing, write 8–12 ideas', '只改一項，寫 8 到 12 個候選'] },
      { t: ['Filter down to three', '最後才篩，選三個'] },
    ],
    notes: [],
  },
  {
    id: 'wojak',
    name: ['Wojak videos', 'Wojak 影片'],
    state: ['Trying it on the next episode', '下一集試行'],
    when: ['Making the next “Life of X” episode.', '做下一集「X 的一生」。要在影片資料夾開新對話。'],
    say: ['做下一集 Wojak，題目是〔題目〕，照試行流程'],
    steps: [
      { t: ['Topic, outline, characters, car, places', '題目、大綱、角色、車、場景'], stop: true },
      { t: ['Full rough cut with old images, story only', '整集草稿：用舊圖頂著，只看劇情'], stop: true },
      { t: ['Draw the final images', '劇情定了才畫正式的圖'] },
      { t: ['Full episode, I list every fix at once', '看整集成片，一次講完要改的'], stop: true },
      { t: ['Fix only what I named, then publish', '只改我點名的地方，點頭才上架'], stop: true },
    ],
    notes: [
      ['At least 8 minutes, no padding.', '至少 8 分鐘，不灌水。'],
      ['NT$300 per video. Reminders at 100 and 200.', '一部 300 元以內，100 元和 200 元各提醒一次。'],
      ['Before I see it: same car, same place, sizes, feet, faces.', '給我看之前先查：車、撞的位置、場景、大小比例、腳的方向、配角的臉。'],
    ],
  },
];
