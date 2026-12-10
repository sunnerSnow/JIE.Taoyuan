import { policies } from "./policies";

// 杰伴出發（JIE GO!）：已經發生的行程（走訪、活動、上節目），新的在前，畫在 /trail 的桃園 13 區地圖上。
// 來源先找候選人官方帳號，找不到再用主流媒體報導；不代表全部行程。還沒發生的行程（LINE 公告的行程預告）放在 schedule.ts。
// 地點、標題與內容照來源原文整理，不加詮釋；區名是本站依地點歸類。行程預告和當天的貼文算同一筆，兩則都列在 sources。
// 來源明確提到的政見才放 policies（slug 打錯 build 會失敗）。

/** 桃園市 13 區（依行政區順序） */
export const districts = ["桃園區", "中壢區", "平鎮區", "八德區", "楊梅區", "蘆竹區", "大溪區", "龍潭區", "龜山區", "大園區", "觀音區", "新屋區", "復興區"] as const;
export type District = (typeof districts)[number];

export type TrailKind = "visit" | "event" | "media";

export const trailKindLabel: Record<TrailKind, string> = { visit: "走訪", event: "活動", media: "上節目" };

export type TrailEntry = {
  /** 網址錨點（/trail#id） */
  id: string;
  /** 行程發生的台灣日期 */
  date: string;
  kind: TrailKind;
  /** 桃園 13 區之一；桃園以外寫 outside；貼文沒寫地點就不填 */
  district?: District | "outside";
  /** 地點：照貼文寫的 */
  place?: string;
  title: string;
  summary: string;
  policies?: string[];
  /** outlet 照政見資料的寫法，例如「黃世杰 Threads」「聯合報」 */
  sources: { outlet: string; title: string; url: string; date: string }[];
};

export const trail: TrailEntry[] = [
  {
    // 貼文沒寫地點
    id: "2026-12-07-su-chiao-hui",
    date: "2026-12-07",
    kind: "visit",
    title: "來找巧慧學姐",
    summary:
      "當天晚上貼文寫：「今天來找巧慧學姐🦦你的努力，大家都看在眼裡。為了心愛的家鄉，大新北跟大桃園，未來都要一起繼續努力、繼續拚！除了向學姐請益，也順便幫我家小企鵝告白，他也是水獺媽媽的忠實聽眾喔！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天來找巧慧學姐，你的努力，大家都看在眼裡", url: "https://www.threads.com/@schuanglawyer/post/DgpnwH8o9oB", date: "2026-12-07" },
    ],
  },
  {
    // 青埔橫跨中壢區、大園區，貼文沒寫是哪一區，所以不填區；準備證件、報名表單連結的三則短貼文（12/3、12/4、12/6）沒有另外列
    id: "2026-12-06-join-dpp",
    date: "2026-12-06",
    kind: "event",
    place: "青埔",
    title: "杰伴入黨企，黃世杰來當您的推薦人",
    summary:
      "12/3 貼文寫：「有很多市民朋友這幾天跟我說，想加入民進黨，一起改變桃園。我也收到一些訊息，詢問我能不能當大家申請入黨推薦人。當然沒問題！」12/4 公布首場在 12/6（日）15:00-16:30，地點青埔；當天晚上貼文寫：「杰伴入黨企！首發場秒殺🐧」接下來會繼續加場、陸續通知填表的人，也感謝艾沐早午餐提供場地。",
    sources: [
      { outlet: "黃世杰 Threads", title: "杰伴入黨企！首發場秒殺", url: "https://www.threads.com/@schuanglawyer/post/Dgm43Q0ozU4", date: "2026-12-06" },
      { outlet: "黃世杰 Threads", title: "杰伴入黨企，黃世杰來當您的推薦人，首場就在12/6（日）！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Dgh1E7II8Iq", date: "2026-12-04" },
      { outlet: "黃世杰 Threads", title: "有很多市民朋友這幾天跟我說，想加入民進黨，一起改變桃園", url: "https://www.threads.com/@schuanglawyer/post/Dge2nC5o_LQ", date: "2026-12-03" },
    ],
  },
  // 11/29、11/30 是投票後的謝票車掃；區名取活動名稱先寫的那區，和車掃專區的對應方式一致
  {
    id: "2026-11-30-sweep-xinwu",
    date: "2026-11-30",
    kind: "visit",
    district: "新屋區",
    place: "新屋區、觀音區",
    title: "在新屋區、觀音區謝票車隊掃街",
    summary:
      "11/29 傍晚預告 11/30 09:00 新屋區、觀音區車隊掃街，從新屋長祥宮出發、到草漯保障宮；當天直播貼文寫：「世杰要親自向每一位小企鵝、小桃企，一路相伴的志工夥伴，以及所有市民朋友，再次致上最深、最真誠的感謝。」隔天早上貼文寫：「感恩謝票車掃第二天，來到新屋、觀音、平鎮、楊梅、龍潭和大溪。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "【直播中】黃世杰感謝有您！新屋區＆觀音區謝票車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DgWO30tI_If", date: "2026-11-30" },
      { outlet: "黃世杰 Threads", title: "感恩謝票車掃第二天，來到新屋、觀音、平鎮、楊梅、龍潭和大溪", url: "https://www.threads.com/@schuanglawyer/post/DgYzs82o4hx", date: "2026-12-01" },
      { outlet: "黃世杰 Threads", title: "11/30 新屋區、觀音區車隊掃街（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgUqjdFo5V6", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "新屋區、觀音區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgUqkRzI8s_", date: "2026-11-29" },
    ],
  },
  {
    id: "2026-11-30-sweep-pingzhen",
    date: "2026-11-30",
    kind: "visit",
    district: "平鎮區",
    place: "平鎮區、楊梅區",
    title: "在平鎮區、楊梅區謝票車隊掃街",
    summary:
      "11/29 傍晚預告 11/30 14:00 平鎮區、楊梅區車隊掃街，從工業七路出發、到幸福鹿時尚美食館；當天下午直播貼文寫：「謝謝大家給我力量，謝謝你們一直都在，我也會一直都在，繼續跟每個桃園人杰伴同行❤️」",
    sources: [
      { outlet: "黃世杰 Threads", title: "【直播中】黃世杰感謝有您！平鎮區＆楊梅區謝票車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DgWuC4MI2ox", date: "2026-11-30" },
      { outlet: "黃世杰 Threads", title: "感恩謝票車掃第二天，來到新屋、觀音、平鎮、楊梅、龍潭和大溪", url: "https://www.threads.com/@schuanglawyer/post/DgYzs82o4hx", date: "2026-12-01" },
      { outlet: "黃世杰 Threads", title: "11/30 平鎮區、楊梅區車隊掃街（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgUqjdFo5V6", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "平鎮區、楊梅區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgUqkRzI8s_", date: "2026-11-29" },
    ],
  },
  {
    id: "2026-11-30-sweep-longtan",
    date: "2026-11-30",
    kind: "visit",
    district: "龍潭區",
    place: "龍潭區、大溪區",
    title: "在龍潭區、大溪區謝票車隊掃街",
    summary:
      "11/29 傍晚預告 11/30 19:00 龍潭區、大溪區車隊掃街，從龍元宮出發、到福滿堂；出發前貼文寫：「龍潭、大溪感恩謝票車掃，很快就要開始！但要麻煩大家等我一下，龍潭來了好多小企鵝🐧」結束後貼文寫：「感恩謝票車掃完成，謝謝大家，深深感謝。」隔天早上貼文寫：「謝謝大家關心我的動向，現在我最想做的一件事，就是多陪伴家人，謝謝他們這大半年來的體諒。」「世杰不會離開，也請各位小企鵝、小桃企繼續跟我杰伴同行。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "感恩謝票車掃完成，謝謝大家，深深感謝", url: "https://www.threads.com/@schuanglawyer/post/DgXmUpgI0GC", date: "2026-11-30" },
      { outlet: "黃世杰 Threads", title: "【直播中】黃世杰感謝有您！龍潭區＆大溪區謝票車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DgXU8yTI5Jg", date: "2026-11-30" },
      { outlet: "黃世杰 Threads", title: "龍潭、大溪感恩謝票車掃，很快就要開始！", url: "https://www.threads.com/@schuanglawyer/post/DgXROGCCM-V", date: "2026-11-30" },
      { outlet: "黃世杰 Threads", title: "感恩謝票車掃第二天，來到新屋、觀音、平鎮、楊梅、龍潭和大溪", url: "https://www.threads.com/@schuanglawyer/post/DgYzs82o4hx", date: "2026-12-01" },
      { outlet: "黃世杰 Threads", title: "11/30 龍潭區、大溪區車隊掃街（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgUqjdFo5V6", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "龍潭區、大溪區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgUqkRzI8s_", date: "2026-11-29" },
    ],
  },
  {
    id: "2026-11-29-sweep-zhongli",
    date: "2026-11-29",
    kind: "visit",
    district: "中壢區",
    place: "中壢區、八德區",
    title: "在中壢區、八德區謝票車隊掃街",
    summary:
      "投票當天深夜貼文寫：「雖然今天的結果不如預期，但我最想做的，依然是向每位一路支持世杰的朋友，深深說一聲『謝謝』。」並預告隔天站上車隊謝票，09:00 中壢區、八德區車隊掃街從南競辦公室出發、回到南競辦公室；當天直播貼文寫：「世杰要感謝每一位小企鵝、小桃企，感謝一路相伴的志工夥伴，感謝235萬市民朋友。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "【直播中】黃世杰感謝有您！中壢區＆八德區謝票車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DgTm3hEI-RF", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "明天，世杰會站上車隊謝票（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgSjQkAo3Ln", date: "2026-11-28" },
      { outlet: "黃世杰 Threads", title: "中壢區、八德區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgSjRqvI2M1", date: "2026-11-28" },
    ],
  },
  {
    id: "2026-11-29-sweep-dayuan",
    date: "2026-11-29",
    kind: "visit",
    district: "大園區",
    place: "大園區、蘆竹區",
    title: "在大園區、蘆竹區謝票車隊掃街",
    summary:
      "投票當天深夜預告 11/29 14:00 大園區、蘆竹區車隊掃街，從大園仁壽宮出發、到南崁五福宮；當天傍晚貼文寫：「今天沿途看見無數親切揮手的鄉親，還有為我比讚、加油打氣的每位小企鵝、小桃企，每一次眼神的交會，都讓我覺得無比溫暖與堅定。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "【直播中】黃世杰感謝有您！大園區＆蘆竹區謝票車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DgUJTS_ow0o", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "今天沿途看見無數親切揮手的鄉親", url: "https://www.threads.com/@schuanglawyer/post/DgUqjdFo5V6", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "明天，世杰會站上車隊謝票（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgSjQkAo3Ln", date: "2026-11-28" },
      { outlet: "黃世杰 Threads", title: "大園區、蘆竹區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgSjRqvI2M1", date: "2026-11-28" },
    ],
  },
  {
    id: "2026-11-29-sweep-taoyuan",
    date: "2026-11-29",
    kind: "visit",
    district: "桃園區",
    place: "桃園區、龜山區",
    title: "在桃園區、龜山區謝票車隊掃街",
    summary:
      "投票當天深夜預告 11/29 19:00 桃園區、龜山區車隊掃街，從文青水園水資源回收中心出發、到北競總；當天深夜貼文寫：「謝謝51萬5,453位走進投票所支持我的朋友，謝謝每一位市民朋友。」「今天走過中壢、八德、大園、蘆竹、龜山和桃園，看見許多人特地在路邊等我，只為了讓我知道，他們會繼續為我加油。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天我說得最多的兩個字，就是「謝謝」", url: "https://www.threads.com/@schuanglawyer/post/DgVL-77o3g3", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "【直播中】黃世杰感謝有您！桃園區＆龜山區謝票車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DgUr2xno6wX", date: "2026-11-29" },
      { outlet: "黃世杰 Threads", title: "明天，世杰會站上車隊謝票（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgSjQkAo3Ln", date: "2026-11-28" },
      { outlet: "黃世杰 Threads", title: "桃園區、龜山區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgSjRqvI2M1", date: "2026-11-28" },
    ],
  },
  {
    // 感言分四則貼文，本站只抓到前兩則；貼文沒寫地點
    id: "2026-11-28-thanks",
    date: "2026-11-28",
    kind: "event",
    title: "今天晚上，我最想做的事情，是好好謝謝大家",
    summary:
      "投票日晚上貼文寫：「今天的結果不如預期，世杰尊重所有市民的選擇，也會承擔這場選舉的結果。對於自己努力不夠、做得不夠好的地方，我會好好反省。但是今天晚上，我最想做的事情，是好好謝謝大家。」也寫：「選舉會結束，但我們還是共同在這座城市生活與工作，我們還是鄰居，還是朋友，還是這片土地上的家人。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天的結果不如預期，世杰尊重所有市民的選擇（1/4）", url: "https://www.threads.com/@schuanglawyer/post/DgSQZ80o75n", date: "2026-11-28" },
      { outlet: "黃世杰 Threads", title: "選舉會結束，但我們還是共同在這座城市生活與工作（2/4）", url: "https://www.threads.com/@schuanglawyer/post/DgSQawqo-zp", date: "2026-11-28" },
    ],
  },
  {
    // 貼文沒寫活動地點
    id: "2026-11-27-eve-party",
    date: "2026-11-27",
    kind: "event",
    title: "翻轉桃園前夜祭",
    summary:
      "晚上 7 點 45 分貼文寫：「歡迎來到翻轉桃園前夜祭」；幾分鐘後的貼文寫：「「翻轉桃園前夜祭」因為部分版權問題，所以沒有直播，歡迎大家現在一起來到現場，活動會到十點喔！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "歡迎來到翻轉桃園前夜祭", url: "https://www.threads.com/@schuanglawyer/post/DgPmjfjCJKd", date: "2026-11-27" },
      { outlet: "黃世杰 Threads", title: "「翻轉桃園前夜祭」因為部分版權問題，所以沒有直播", url: "https://www.threads.com/@schuanglawyer/post/DgPnVAoI-7d", date: "2026-11-27" },
    ],
  },
  {
    id: "2026-11-27-dazhu-market",
    date: "2026-11-27",
    kind: "visit",
    // 同一則貼文寫了蘆竹、桃園、中壢三地；地圖上依寫明地點的大竹市場歸蘆竹區
    district: "蘆竹區",
    place: "蘆竹大竹市場",
    title: "到蘆竹大竹市場，在桃園、中壢徒步掃街",
    summary:
      "當天深夜貼文寫：「今天除了車隊掃街，我也來到蘆竹大竹市場，桃園、中壢徒步掃街。一步一腳印，鍥而不捨拚到最後一刻！」晚上 8 點的貼文寫：「小企鵝陸戰隊🐧中壢區徒步掃街拜票中！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天除了車隊掃街，我也來到蘆竹大竹市場，桃園、中壢徒步掃街", url: "https://www.threads.com/@schuanglawyer/post/DgP7Z3kIwE9", date: "2026-11-27" },
      { outlet: "黃世杰 Threads", title: "小企鵝陸戰隊中壢區徒步掃街拜票中！", url: "https://www.threads.com/@schuanglawyer/post/DgPoectCG6c", date: "2026-11-27" },
    ],
  },
  {
    id: "2026-11-27-sweep-xinwu",
    date: "2026-11-27",
    kind: "visit",
    district: "新屋區",
    place: "新屋區",
    title: "回到家鄉新屋車隊掃街",
    summary:
      "前一天預告 11/27 13:30 新屋區車隊掃街 ft. 企鵝阿姆，從長祥宮出發、到新屋分院旁；當天傍晚貼文寫：「明天，就是決定桃園未來的投票日，世杰選擇回到最初的起點，回到我的家鄉新屋、我求學的中壢。」當天深夜貼文寫：「今天傍晚，我完成這個月以來的27場車隊掃街。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "世杰選擇回到最初的起點，回到我的家鄉新屋、我求學的中壢", url: "https://www.threads.com/@schuanglawyer/post/DgPlO_sI59I", date: "2026-11-27" },
      { outlet: "黃世杰 Threads", title: "今天沒有晚安圖，只想跟大家說幾句心裡話", url: "https://www.threads.com/@schuanglawyer/post/DgP-YJFo1I9", date: "2026-11-27" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃腳步不停，繼續出發中壢區、新屋區！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgNbQcHE_38", date: "2026-11-26" },
      { outlet: "黃世杰 Threads", title: "中壢區、新屋區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgNbkFOknTL", date: "2026-11-26" },
    ],
  },
  {
    id: "2026-11-27-sweep-zhongli",
    date: "2026-11-27",
    kind: "visit",
    district: "中壢區",
    place: "中壢區",
    title: "回到求學的中壢車隊掃街",
    summary:
      "前一天預告 11/27 11:00 中壢區車隊掃街 ft. 企鵝阿姆，從南競辦公室出發、回到南競辦公室；當天傍晚貼文寫：「世杰選擇回到最初的起點，回到我的家鄉新屋、我求學的中壢。一路走來，流過的汗水、握過的每雙手都歷歷在目，都是讓世杰繼續向前最大的力量。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "世杰選擇回到最初的起點，回到我的家鄉新屋、我求學的中壢", url: "https://www.threads.com/@schuanglawyer/post/DgPlO_sI59I", date: "2026-11-27" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃腳步不停，繼續出發中壢區、新屋區！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgNbQcHE_38", date: "2026-11-26" },
      { outlet: "黃世杰 Threads", title: "中壢區、新屋區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgNbkFOknTL", date: "2026-11-26" },
    ],
  },
  {
    // 官方 Threads 沒有這場的貼文，依三立新聞網當晚的兩篇報導；報導寫「南桃園」，賴清德致詞說「中壢民主聖地」，官方 YouTube 短片標題也寫「齊聚中壢」，所以歸中壢區
    id: "2026-11-26-rally",
    date: "2026-11-26",
    kind: "event",
    district: "中壢區",
    place: "南桃園（中壢）",
    title: "在南桃園舉辦「團杰之夜」",
    summary:
      "三立新聞網報導：「今（26）日晚間，民進黨桃園市長候選人黃世杰，在南桃園舉辦「團杰之夜」，邀集多名黨內重量級人士站台助講，包括總統賴清德、內政部長劉世芳、民進黨榮譽主委許信良、行政院秘書長張惇涵、前行政院副院長葉菊蘭及行政院政務委員陳時中，接力替黃世杰助陣。」",
    sources: [
      { outlet: "三立新聞網", title: "綠營大咖齊聚桃園力挺！支持者激動高喊「凍蒜」　黃世杰：一起回家投票", url: "https://www.setn.com/news/1945528", date: "2026-11-26" },
      { outlet: "三立新聞網", title: "決戰桃園！賴清德批「張善政心不在桃園」　挺黃世杰高呼：繼承民主香火", url: "https://www.setn.com/news/1945533", date: "2026-11-26" },
    ],
  },
  {
    // 路線圖卡是李宗豪的「豪友同行 龜山車掃」（09:30、14:00 兩段），貼文沒寫世杰跟了哪幾段，所以沒有收進行程預告
    id: "2026-11-26-sweep-guishan",
    date: "2026-11-26",
    kind: "visit",
    district: "龜山區",
    place: "龜山區",
    title: "和李宗豪在龜山區車隊掃街",
    summary: "當天早上貼文寫：「龜山的市民朋友早安！我跟李宗豪議員車隊掃街中🚗」並貼出當天的路線圖卡（李宗豪的「豪友同行 龜山車掃」）。",
    sources: [
      { outlet: "黃世杰 Threads", title: "龜山的市民朋友早安！我跟李宗豪議員車隊掃街中", url: "https://www.threads.com/@schuanglawyer/post/DgMAL1VCctJ", date: "2026-11-26" },
      { outlet: "黃世杰 Threads", title: "今天的路線", url: "https://www.threads.com/@schuanglawyer/post/DgMATVACTL0", date: "2026-11-26" },
    ],
  },
  {
    id: "2026-11-26-huilong",
    date: "2026-11-26",
    kind: "visit",
    district: "龜山區",
    place: "迴龍站路口",
    title: "到迴龍站路口，向準備去雙北上班的市民打招呼",
    summary:
      "前一天預告 11/26（四）07:30 在迴龍派出所前（集合地點龜山區萬壽路一段中正路路口）；當天貼文寫：「迴龍位在龜山、新北交界，是跨越行政區劃的生活圈，我相信城市地理上的邊界不該是建設的侷限，應該是雙邊合作的發軔。」北北基桃四位候選人已經建立聯繫機制，未來進入市府將成立正式的跨市合作平台；針對迴龍的發展，也會跟未來的新北市長蘇巧慧展開跨市合作，加速打通捷運棕線，推動邊界公車協作與交維聯防。",
    policies: ["three-hubs-six-lines"],
    sources: [
      { outlet: "黃世杰 Threads", title: "今天一早，我到迴龍站路口，向準備去雙北上班的市民打招呼", url: "https://www.threads.com/@schuanglawyer/post/DgMJB_7CfRN", date: "2026-11-26" },
      { outlet: "黃世杰 Threads", title: "迴龍的市民朋友，我們明天早上見（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgKm5H5oGXB", date: "2026-11-25" },
      { outlet: "黃世杰 Threads", title: "迴龍的朋友在哪裡！明天早上見！", url: "https://www.threads.com/@schuanglawyer/post/DgKooifID3k", date: "2026-11-25" },
    ],
  },
  {
    // 貼文只寫在路上，沒寫到南崁的行程
    id: "2026-11-24-nankan",
    date: "2026-11-24",
    kind: "visit",
    district: "蘆竹區",
    place: "南崁",
    title: "南崁的朋友，我在路上了",
    summary: "晚上 8 點半貼文寫：「南崁的朋友，我在路上了！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "南崁的朋友，我在路上了！", url: "https://www.threads.com/@schuanglawyer/post/DgH9Pylo4_K", date: "2026-11-24" },
    ],
  },
  {
    // 兩場車掃的當天貼文合在一起寫、沒有分場，所以兩筆都列同樣的當天貼文；id 結尾的 am、pm 讓車隊掃街專區依時間先後對上
    id: "2026-11-24-sweep-taoyuan-pm",
    date: "2026-11-24",
    kind: "visit",
    district: "桃園區",
    place: "桃園藝文特區",
    title: "和企鵝阿姆在桃園區車隊掃街（藝文）",
    summary:
      "前一天預告 11/24 14:00 桃園區車隊掃街（藝文），邀請藝文特區的好朋友一起為世杰加油，從北競總出發；當天深夜貼文寫：「謝謝老婆、企鵝阿姆今天不畏風雨陪我車掃」，隔天又寫：「昨天我老婆的企鵝舞很受歡迎，就算天氣不好，他還是展現活力，鼓舞身邊每一個人，也包括有點I的我。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "謝謝老婆、企鵝阿姆今天不畏風雨陪我車掃", url: "https://www.threads.com/@schuanglawyer/post/DgITNvII5qs", date: "2026-11-24" },
      { outlet: "黃世杰 Threads", title: "昨天我老婆的企鵝舞很受歡迎", url: "https://www.threads.com/@schuanglawyer/post/DgJwCa5CD_z", date: "2026-11-25" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃，桃園藝文特區的朋友我們來了！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgFCFhgo71o", date: "2026-11-23" },
      { outlet: "黃世杰 Threads", title: "藝文特區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgFCN_Po-OU", date: "2026-11-23" },
    ],
  },
  {
    id: "2026-11-24-sweep-taoyuan-am",
    date: "2026-11-24",
    kind: "visit",
    district: "桃園區",
    place: "桃園中路",
    title: "和企鵝阿姆在桃園區車隊掃街（中路）",
    summary:
      "前一天預告 11/24 09:00 桃園區車隊掃街，邀請所有中路的好朋友一起出門，從北競總出發、到龍城一街；當天深夜貼文寫：「謝謝老婆、企鵝阿姆今天不畏風雨陪我車掃」，隔天又寫：「昨天我老婆的企鵝舞很受歡迎，就算天氣不好，他還是展現活力，鼓舞身邊每一個人，也包括有點I的我。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "謝謝老婆、企鵝阿姆今天不畏風雨陪我車掃", url: "https://www.threads.com/@schuanglawyer/post/DgITNvII5qs", date: "2026-11-24" },
      { outlet: "黃世杰 Threads", title: "昨天我老婆的企鵝舞很受歡迎", url: "https://www.threads.com/@schuanglawyer/post/DgJwCa5CD_z", date: "2026-11-25" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃，桃園中路的市民朋友我們來了！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgEybq5k76a", date: "2026-11-23" },
      { outlet: "黃世杰 Threads", title: "09:00 桃園區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DgEyk9Vo_hS", date: "2026-11-23" },
    ],
  },
  {
    // 隔天 09:09 的貼文寫「杰伴車隊來到中壢、平鎮、八德」，那時 11/24 的車掃剛從桃園區出發，寫的是前一天；
    // 11/23 晚上另有「今晚八德車掃」的貼文。中壢、平鎮那幾場的時間貼文沒寫；區名依當晚的八德區
    id: "2026-11-23-sweep-bade",
    date: "2026-11-23",
    kind: "visit",
    district: "八德區",
    place: "中壢、平鎮、八德",
    title: "杰伴車隊來到中壢、平鎮、八德",
    summary:
      "當天晚上貼文寫：「今晚八德車掃，準備上車出發前，被一群小小企鵝攔住」，他們用純真的童音唱〈有一個人叫黃世杰〉幫世杰加油打氣。隔天早上貼文寫：「杰伴車隊來到中壢、平鎮、八德🚗沿途每一雙揮舞的手、每一聲熱情的加油，都在傳達同一個心聲，桃園不能再等！」感謝總召蔡其昌會長來給他擁抱，感謝張雅琳委員三度站上戰車相挺。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今晚八德車掃，準備上車出發前被一群小小企鵝攔住", url: "https://www.threads.com/@schuanglawyer/post/DgFlZa9CI-j", date: "2026-11-23" },
      { outlet: "黃世杰 Threads", title: "杰伴車隊來到中壢、平鎮、八德", url: "https://www.threads.com/@schuanglawyer/post/DgGvdqrIzWa", date: "2026-11-24" },
    ],
  },
  {
    id: "2026-11-23-zhongli-junction",
    date: "2026-11-23",
    kind: "visit",
    district: "中壢區",
    place: "環北路、延平路口",
    title: "在環北路、延平路口向上班上課的市民問好",
    summary:
      "早上貼文寫：「中壢早安☀️我在環北路、延平路口，跟上班上課的市民朋友問好！」中午的貼文寫，前一天下午和中壢隊的議員出席親子座談會後，「今天早上我們也站在路口，向早起上班上課的市民朋友打聲招呼說早安！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "中壢早安，我在環北路、延平路口跟上班上課的市民朋友問好", url: "https://www.threads.com/@schuanglawyer/post/DgEBEkKiDAg", date: "2026-11-23" },
      { outlet: "黃世杰 Threads", title: "中壢是南桃園發展的重要引擎，也是我童年成長的地方", url: "https://www.threads.com/@schuanglawyer/post/DgEaX3Io3Yt", date: "2026-11-23" },
    ],
  },
  {
    // 貼文沒寫座談會的地點
    id: "2026-11-22-zhongli-forum",
    date: "2026-11-22",
    kind: "event",
    title: "出席中壢隊「團杰中壢 四席全上」親子座談會",
    summary:
      "隔天貼文寫：「昨天下午，我出席中壢隊『團杰中壢 四席全上』親子座談會」，和彭俊豪、魏筠、張曉昀、黃崇真四位議員合體。貼文也提到，中壢的交通未來要加速鐵路地下化進程、改善公車路網，兼顧人本交通與通學安全；醫療方面優先發展癌症、兒童、高齡及急重症特色醫療，全力爭取桃園第二座醫學中心。",
    policies: ["three-hubs-six-lines", "bus-network-reform", "people-first-streets", "better-healthcare"],
    sources: [
      { outlet: "黃世杰 Threads", title: "中壢是南桃園發展的重要引擎，也是我童年成長的地方", url: "https://www.threads.com/@schuanglawyer/post/DgEaX3Io3Yt", date: "2026-11-23" },
    ],
  },
  {
    // 預告寫「蔡英文總統」、直播貼文寫「蔡英文前總統」，summary 照直播貼文
    id: "2026-11-22-north-rally",
    date: "2026-11-22",
    kind: "event",
    district: "桃園區",
    place: "朝陽公園",
    title: "參加「黃世杰北桃園大團杰之夜」",
    summary:
      "前兩天預告 11/22（日）17:00 進場，地點在朝陽公園（桃園區三民路二段212號）；當天傍晚貼文寫「各位親愛的市民朋友，朝陽公園見！」並同步直播，直播貼文寫：「賴清德總統、蔡英文前總統、行政院卓榮泰院長、勞動部洪申翰部長，齊聚北桃園，①起挺黃世杰。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "【直播中】2026黃世杰北桃園大團杰之夜", url: "https://www.threads.com/@schuanglawyer/post/DgCjK3-I5h9", date: "2026-11-22" },
      { outlet: "YouTube", title: "【直播】2026黃世杰北桃園大團杰之夜", url: "https://www.youtube.com/live/0vHMkpdT7-U", date: "2026-11-22" },
      { outlet: "黃世杰 Threads", title: "各位親愛的市民朋友，朝陽公園見！", url: "https://www.threads.com/@schuanglawyer/post/DgCe1efiCGt", date: "2026-11-22" },
      { outlet: "黃世杰 Threads", title: "黃世杰北桃園大團杰之夜，邀請您杰伴同行（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df9yWH6mvq_", date: "2026-11-20" },
    ],
  },
  {
    id: "2026-11-22-xinwu-walk",
    date: "2026-11-22",
    kind: "visit",
    district: "新屋區",
    place: "新屋市區",
    title: "回到家鄉新屋，在新屋市區徒步掃街",
    summary:
      "前一天預告 11/22（日）07:30 在新屋國小門口集合，要再次回到家鄉新屋，走到最熟悉的新屋街頭，緊握大家的手；當天早上貼文寫：「恁早☀️我在新屋市區徒步掃街中！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "恁早，我在新屋市區徒步掃街中！", url: "https://www.threads.com/@schuanglawyer/post/DgBhhclki2-", date: "2026-11-22" },
      { outlet: "黃世杰 Threads", title: "明天早上，世杰要再次回到我的家鄉新屋（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df_hav4GvEu", date: "2026-11-21" },
    ],
  },
  {
    id: "2026-11-21-jiaobanshan",
    date: "2026-11-21",
    kind: "visit",
    district: "復興區",
    place: "角板山形象商圈",
    title: "到角板山形象商圈向鄉親問好",
    summary:
      "前一天預告 11/21（六）14:00 在仁愛公有收費平面停車場集合，到角板山形象商圈和復興區的鄉親打招呼；當天下午貼文寫：「我在復興區！跟角板山形象商圈的市民朋友問好！」晚上貼文寫，未來將持續關注復興區的交通建設與商圈發展，推動北橫觀光振興，讓醫療服務走進部落，照顧每位鄉親的需求，同時積極為地方爭取更多資源，帶動復興區整體發展。",
    policies: ["indigenous-four"],
    sources: [
      { outlet: "黃世杰 Threads", title: "今天下午，世杰來到復興區角板山形象商圈", url: "https://www.threads.com/@schuanglawyer/post/DgAcYG0Izjb", date: "2026-11-21" },
      { outlet: "黃世杰 Threads", title: "我在復興區！跟角板山形象商圈的市民朋友問好！", url: "https://www.threads.com/@schuanglawyer/post/Df_nLyqCJ0m", date: "2026-11-21" },
      { outlet: "黃世杰 Threads", title: "世杰要來到角板山形象商圈，和復興區的鄉親朋友們打招呼（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df9QJiBo2Jo", date: "2026-11-20" },
    ],
  },
  {
    id: "2026-11-21-nanmen-market",
    date: "2026-11-21",
    kind: "visit",
    district: "桃園區",
    place: "南門市場",
    title: "到南門市場向攤商、市民問好",
    summary:
      "前一天預告 11/21（六）08:00 在喜憨兒南門公園庇護商店集合，到南門市場和鄉親打招呼，並提到未來除了讓傳統市場保有熟悉人情味，也將持續改善市場環境與設施，提升採買品質；當天早上貼文寫：「現此時，世杰在南門市場，向早起的市民跟攤商朋友問好☀️」",
    policies: ["traditional-markets"],
    sources: [
      { outlet: "黃世杰 Threads", title: "現此時，世杰在南門市場，向早起的市民跟攤商朋友問好", url: "https://www.threads.com/@schuanglawyer/post/Df-8VliiLXR", date: "2026-11-21" },
      { outlet: "黃世杰 Threads", title: "溫暖出發！明早來到南門市場（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df9KkWhIwVU", date: "2026-11-20" },
    ],
  },
  {
    // 當天貼文沒有寫「我」到場，附圖可以看到黃世杰和蕭美琴副總統一起在鎮撫宮前和民眾互動
    id: "2026-11-20-zhenfu-temple",
    date: "2026-11-20",
    kind: "event",
    district: "桃園區",
    place: "桃園鎮撫宮",
    title: "和蕭美琴副總統到桃園鎮撫宮",
    summary:
      "前一天預告 11/20（五）13:00 蕭美琴副總統將到桃園鎮撫宮（桃園區青溪里鎮撫街43號）參香祈福；當天貼文寫：「蕭美琴副總統今天代表賴清德總統，來到桃園鎮撫宮贈匾。鎮撫宮是小檜溪在地信仰中心，長年庇佑地方平安，更是深耕公益、凝聚在地善念的重要力量。」",
    sources: [
      { outlet: "黃世杰 Threads", title: "蕭美琴副總統今天代表賴清德總統，來到桃園鎮撫宮贈匾", url: "https://www.threads.com/@schuanglawyer/post/Df9ct0GmxTr", date: "2026-11-20" },
      { outlet: "黃世杰 Threads", title: "明天，蕭美琴副總統將到桃園鎮撫宮參香祈福！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df6vG4JGob-", date: "2026-11-19" },
    ],
  },
  {
    id: "2026-11-20-zhongli-markets",
    date: "2026-11-20",
    kind: "visit",
    district: "中壢區",
    place: "新明市場、萬利市場",
    title: "到新明市場、萬利市場向攤商、市民問好",
    summary:
      "前一天預告 11/20（五）09:30 在中壢區明德路60號集合，安排新明市場與萬利市場的雙市場行程，並提到「中壢是桃園發展大動脈，世杰未來會加速區域交通順暢、全面提升市容品質，打造更宜居、更繁榮的中壢」；當天早上貼文寫：「感謝中壢鄉親的熱情❤️‍🔥 開掃新明市場、萬利市場！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "感謝中壢鄉親的熱情，開掃新明市場、萬利市場！", url: "https://www.threads.com/@schuanglawyer/post/Df8i4fJiJn5", date: "2026-11-20" },
      { outlet: "黃世杰 Threads", title: "雙市場連線！明日中壢作伙挺（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df6Ozswo81i", date: "2026-11-19" },
    ],
  },
  {
    // 隔天凌晨貼文「今天杰伴車掃到八德、楊梅」寫了兩場車掃，依區分成兩筆；沒有抓到這天的預告與路線貼文，
    // 貼文沒寫時間，也沒寫郭昱晴、林俊憲兩位委員各陪哪一場，所以兩筆都不寫來賓
    id: "2026-11-19-sweep-yangmei",
    date: "2026-11-19",
    kind: "visit",
    district: "楊梅區",
    place: "楊梅區",
    title: "在楊梅區車隊掃街",
    summary:
      "隔天凌晨貼文寫：「冷風吹不熄熱情！今天杰伴車掃到八德、楊梅🚗」氣溫下降很多，但是看到市民朋友冒著冷風，站出來為世杰吶喊加油，心裡非常感動；感謝萬老師郭昱晴委員、戒慎恐懼會長林俊憲委員來相挺。",
    sources: [{ outlet: "黃世杰 Threads", title: "冷風吹不熄熱情！今天杰伴車掃到八德、楊梅", url: "https://www.threads.com/@schuanglawyer/post/Df7m5CDo8AF", date: "2026-11-20" }],
  },
  {
    id: "2026-11-19-sweep-bade",
    date: "2026-11-19",
    kind: "visit",
    district: "八德區",
    place: "八德區",
    title: "在八德區車隊掃街",
    summary:
      "隔天凌晨貼文寫：「冷風吹不熄熱情！今天杰伴車掃到八德、楊梅🚗」氣溫下降很多，但是看到市民朋友冒著冷風，站出來為世杰吶喊加油，心裡非常感動；感謝萬老師郭昱晴委員、戒慎恐懼會長林俊憲委員來相挺。",
    sources: [{ outlet: "黃世杰 Threads", title: "冷風吹不熄熱情！今天杰伴車掃到八德、楊梅", url: "https://www.threads.com/@schuanglawyer/post/Df7m5CDo8AF", date: "2026-11-20" }],
  },
  {
    // 當天貼文「今天車掃來到楊梅、大園！」同時寫了下午楊梅、晚上大園兩場車掃，依場次分成兩筆
    id: "2026-11-18-sweep-dayuan",
    date: "2026-11-18",
    kind: "visit",
    district: "大園區",
    place: "大園區",
    title: "和陳柏惟在大園區車隊掃街",
    summary:
      "前一天預告 11/18 19:00 大園區車隊掃街 ft. 立院榮譽顧問陳柏惟；當天深夜貼文寫：「今天車掃來到楊梅、大園！桃園是黃世杰一生的全部，我會用拚命三郎的精神，把我的市政願景，落實在這片土地的每條巷弄、每個角落。」感謝3Q陳柏惟用活力陪伴大園鄉親與線上網友，讓車掃充滿歡笑。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天車掃來到楊梅、大園！", url: "https://www.threads.com/@schuanglawyer/post/Df47JEzo-sQ", date: "2026-11-19" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃接下來要到楊梅區、大園區跟大家見面！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df1niPQE-jn", date: "2026-11-17" },
      { outlet: "黃世杰 Threads", title: "楊梅區、大園區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df1oCkxIyMC", date: "2026-11-17" },
    ],
  },
  {
    // 起點在平鎮區延平路三段，路線大多在楊梅；依貼文「今天車掃來到楊梅、大園」歸楊梅區
    id: "2026-11-18-sweep-yangmei",
    date: "2026-11-18",
    kind: "visit",
    district: "楊梅區",
    place: "楊梅區",
    title: "和楊烈在楊梅區車隊掃街",
    summary:
      "前一天預告 11/18 14:00 楊梅區車隊掃街 ft. 藝人楊烈；當天深夜貼文寫：「今天車掃來到楊梅、大園！」感謝楊烈大哥改編歌詞「如果能夠，把世杰放在你左右」，溫暖了大家。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天車掃來到楊梅、大園！", url: "https://www.threads.com/@schuanglawyer/post/Df47JEzo-sQ", date: "2026-11-19" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃接下來要到楊梅區、大園區跟大家見面！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df1niPQE-jn", date: "2026-11-17" },
      { outlet: "黃世杰 Threads", title: "楊梅區、大園區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df1oCkxIyMC", date: "2026-11-17" },
    ],
  },
  {
    // 隔天貼文「車掃來到龜山、觀音！」同時寫了兩場車掃，依場次分成兩筆；何志偉陪觀音場依當天的觀音區車掃資訊更新貼文
    id: "2026-11-17-sweep-guanyin",
    date: "2026-11-17",
    kind: "visit",
    district: "觀音區",
    place: "觀音區",
    title: "和何志偉在觀音區車隊掃街",
    summary:
      "當天上午貼文更新觀音區車掃資訊：晚上邀請總統府何志偉副秘書長一起到觀音和大家打招呼，車掃路線不變。隔天貼文寫：「車掃來到龜山、觀音！」兩地的生活面貌不同，但市民朋友有同樣炙熱的心，「大家期盼市政再次動起來，交通建設、產業發展大步向前」；感謝過去一路栽培他的觀音鄉親，沿途給他最熱情奔放的鼓勵。",
    sources: [
      { outlet: "黃世杰 Threads", title: "車掃來到龜山、觀音！", url: "https://www.threads.com/@schuanglawyer/post/Df3L1KkEkGy", date: "2026-11-18" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃觀音區車掃資訊更新（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Df065ISkyNq", date: "2026-11-17" },
    ],
  },
  {
    // 官方貼文沒寫龜山場的時段、起點和陪同者；林楚茵陪龜山場、從虎頭山創新園區出發，依自由時報報導
    id: "2026-11-17-sweep-guishan",
    date: "2026-11-17",
    kind: "visit",
    district: "龜山區",
    place: "龜山區",
    title: "和林楚茵在龜山區車隊掃街",
    summary:
      "隔天貼文寫：「車掃來到龜山、觀音！一路上，好多市民朋友聽見聲音，特地從家裡跑出來為我們揮手加油」，感謝林楚茵委員、總統府何志偉副秘書長來陪他車掃。自由時報報導，下午的龜山車掃由立委林楚茵與市議員李宗豪、陳雅倫陪同，車隊從虎頭山創新園區出發。",
    sources: [
      { outlet: "黃世杰 Threads", title: "車掃來到龜山、觀音！", url: "https://www.threads.com/@schuanglawyer/post/Df3L1KkEkGy", date: "2026-11-18" },
      {
        outlet: "自由時報",
        title: "林楚茵、何志偉陪同黃世杰車掃 小二生手寫信喊「叫爸媽投你」！",
        url: "https://news.ltn.com.tw/news/Taoyuan/breakingnews/5644254",
        date: "2026-11-17",
      },
    ],
  },
  {
    // 官方貼文只有預告和直播連結；發表會上談的政見依台灣好新聞的報導
    id: "2026-11-17-policy-presentation",
    date: "2026-11-17",
    kind: "media",
    title: "參加桃園市第4屆市長選舉公辦電視政見發表會",
    summary:
      "當天早上貼文寫：「2026桃園市長公辦電視政見發表會，即將登場！」要向市民朋友分享市政願景：「我心目中的桃園，是一座年輕有活力的城市，是連結台灣與世界的國門心都，更是235萬市民都宜居宜業的幸福家園。」並在 YouTube 直播。台灣好新聞報導，他以產業升級、交通改革及醫療建設為第一階段三大施政主軸，包括爭取台積電進駐龍科三期、優先解決「幽靈公車」問題、建立「幹線、生活圈、接駁」三級公共運輸路網、加速捷運綠線、綠線延伸中壢及棕線等工程、重新啟動清大醫院BOT計畫；第二輪提出文化觀光、青年住宅及育兒教育等規劃，包括發展「演唱會經濟」、「國門微旅行」、4年內釋出至少2,000戶婚育宅、建置「透明育兒地圖」、推動教師行政減量及打造「十分鐘遊戲圈」。",
    policies: [
      "industry-four",
      "bus-network-reform",
      "three-hubs-six-lines",
      "better-healthcare",
      "arts-culture-wave",
      "housing-policy",
      "friendly-childcare",
      "education-five",
      "ten-minute-playgrounds",
    ],
    sources: [
      { outlet: "黃世杰 Threads", title: "2026桃園市長公辦電視政見發表會，即將登場！", url: "https://www.threads.com/@schuanglawyer/post/Df0knigmopQ", date: "2026-11-17" },
      { outlet: "黃世杰 Threads", title: "直播：桃園市第4屆市長選舉公辦電視政見發表會", url: "https://www.threads.com/@schuanglawyer/post/Df0rXzJEqfK", date: "2026-11-17" },
      {
        outlet: "台灣好新聞",
        title: "出席公辦政見會　黃世杰提產業交通醫療三大改革打造「國門心都世界桃園」",
        url: "https://tw.news.yahoo.com/%E5%87%BA%E5%B8%AD%E5%85%AC%E8%BE%A6%E6%94%BF%E8%A6%8B%E6%9C%83-%E9%BB%83%E4%B8%96%E6%9D%B0%E6%8F%90%E7%94%A2%E6%A5%AD%E4%BA%A4%E9%80%9A%E9%86%AB%E7%99%82%E4%B8%89%E5%A4%A7%E6%94%B9%E9%9D%A9%E6%89%93%E9%80%A0-%E5%9C%8B%E9%96%80%E5%BF%83%E9%83%BD%E4%B8%96%E7%95%8C%E6%A1%83%E5%9C%92-071246783.html",
        date: "2026-11-17",
      },
    ],
  },
  {
    // 當天貼文「早安大溪！晚安內壢！」同時寫了早上大溪、晚上中壢兩場車掃，依場次分成兩筆
    id: "2026-11-16-sweep-zhongli",
    date: "2026-11-16",
    kind: "visit",
    district: "中壢區",
    place: "內壢",
    title: "和郭昱晴在中壢區車隊掃街",
    summary:
      "前一天預告 11/16 19:00 中壢區車隊掃街 ft. 郭昱晴委員，晚上同步直播；當天貼文寫：「早安大溪！晚安內壢！」感謝李正皓主持人、郭昱晴委員兩位戰將來陪他車掃，「投票倒數12天，翻轉桃園的機會近在眼前」。",
    sources: [
      { outlet: "黃世杰 Threads", title: "早安大溪！晚安內壢！", url: "https://www.threads.com/@schuanglawyer/post/Dfzs-Gco8r-", date: "2026-11-16" },
      { outlet: "黃世杰 Threads", title: "直播中：2026黃世杰 中壢區車隊掃街 ft. 郭昱晴", url: "https://www.threads.com/@schuanglawyer/post/DfzOR3FI7ly", date: "2026-11-16" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃腳步不停，明天到大溪、中壢！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Dfv4PgQIx3t", date: "2026-11-15" },
      { outlet: "黃世杰 Threads", title: "大溪區、中壢區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Dfv4S9RoxyS", date: "2026-11-15" },
    ],
  },
  {
    id: "2026-11-16-sweep-daxi",
    date: "2026-11-16",
    kind: "visit",
    district: "大溪區",
    place: "大溪區",
    title: "和李正皓在大溪區車隊掃街",
    summary:
      "前一天預告 11/16 09:30 大溪區車隊掃街 ft. 知名主持人李正皓；當天貼文寫：「早安大溪！晚安內壢！即使是被視為艱困的地帶，只要堅持信念，就能看見希望。市民想要改變怠速市政的渴望，已經匯聚成一股強大的力量。」感謝李正皓主持人、郭昱晴委員兩位戰將來陪他車掃。",
    sources: [
      { outlet: "黃世杰 Threads", title: "早安大溪！晚安內壢！", url: "https://www.threads.com/@schuanglawyer/post/Dfzs-Gco8r-", date: "2026-11-16" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃腳步不停，明天到大溪、中壢！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Dfv4PgQIx3t", date: "2026-11-15" },
      { outlet: "黃世杰 Threads", title: "大溪區、中壢區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Dfv4S9RoxyS", date: "2026-11-15" },
    ],
  },
  {
    id: "2026-11-15-sweep-guishan",
    date: "2026-11-15",
    kind: "visit",
    district: "龜山區",
    place: "龜山區",
    title: "和吳怡農在龜山區車隊掃街",
    summary:
      "前一天預告 11/15 14:00 杰伴大車掃到龜山，歡迎壯闊台灣聯盟創辦人吳怡農攜手同行；當晚貼文寫：「感謝龜山市民朋友的熱情支持！」看見大家跟家人、孩子跟寵物一起到戶外跟掃街車隊打招呼，「民主可以充滿歡樂、希望與期待感」；未來擔任市長，會全力兌現對交通改善、托育量能及寵物友善的承諾。吳怡農戴上企鵝帽陪他一起車掃。",
    policies: ["friendly-childcare", "pet-friendly"],
    sources: [
      { outlet: "黃世杰 Threads", title: "感謝龜山市民朋友的熱情支持！", url: "https://www.threads.com/@schuanglawyer/post/DfxEm5jo1ka", date: "2026-11-15" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃到龜山，歡迎壯闊台灣聯盟創辦人吳怡農攜手同行（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DftaNxho2Ux", date: "2026-11-14" },
      { outlet: "黃世杰 Threads", title: "車掃路線：成功陸橋→文青水園水資源回收中心（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DftaOnvI-K4", date: "2026-11-14" },
    ],
  },
  {
    id: "2026-11-15-guishan-market",
    date: "2026-11-15",
    kind: "visit",
    district: "龜山區",
    place: "龜山市場",
    title: "到龜山市場向攤商、市民問好",
    summary:
      "早上貼文寫：「龜山𠢕早！我正在龜山市場掃街」；中午貼文寫：「今天我再度來到龜山市場，市民一次比一次熱情。」有位老闆說上次看到他的時候比較大隻、現在瘦太多，離開前還特別準備點心；也拜訪了新住民姐妹的店，收到他們特別送上的家鄉美食。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天我再度來到龜山市場，市民一次比一次熱情", url: "https://www.threads.com/@schuanglawyer/post/DfwE7P4I6Vw", date: "2026-11-15" },
      { outlet: "黃世杰 Threads", title: "龜山𠢕早！我正在龜山市場掃街", url: "https://www.threads.com/@schuanglawyer/post/DfvjQDtCIfC", date: "2026-11-15" },
    ],
  },
  {
    // 起點在平鎮區中豐路，路線大多在龍潭；依貼文「今晚杰伴車隊來到龍潭」歸龍潭區
    id: "2026-11-14-sweep-longtan",
    date: "2026-11-14",
    kind: "visit",
    district: "龍潭區",
    place: "龍潭",
    title: "和張雅琳在龍潭區車隊掃街",
    summary:
      "前兩天預告 11/14 17:00 龍潭區車隊掃街 ft. 張雅琳委員；當晚貼文寫：「今晚杰伴車隊來到龍潭，雖然天氣濕冷，沿路還是有許多不畏風雨跟黑暗的市民朋友，站出來跟世杰揮手。」提到龍潭轉運站啟用隔天，他清晨六點半就到公車站瞭解民眾反映的狀況，隨後也提出完整公車政見，要解決通勤族的問題；四年前和文燦、運鵬一起推動台積電進駐龍科三期，「我們必須讓先進製程落腳、讓優質工作機會留下來」。",
    policies: ["bus-network-reform", "industry-four"],
    sources: [
      { outlet: "黃世杰 Threads", title: "今晚杰伴車隊來到龍潭", url: "https://www.threads.com/@schuanglawyer/post/Dfufd6wowTR", date: "2026-11-14" },
      { outlet: "黃世杰 Threads", title: "早上09:30 中壢區 ft. 陳其邁市長、傍晚17:00 龍潭區 ft. 張雅琳委員（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfsB7S8oyPe", date: "2026-11-14" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃繼續向前衝！11/14 中壢區、龍潭區車隊掃街（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfpQRs2o5gd", date: "2026-11-12" },
      { outlet: "黃世杰 Threads", title: "中壢區、龍潭區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfpQodNI24D", date: "2026-11-12" },
    ],
  },
  {
    id: "2026-11-14-lee-po-she",
    date: "2026-11-14",
    kind: "event",
    district: "桃園區",
    place: "李柏瑟競選總部",
    title: "參加李柏瑟議員候選人競選總部成立大會",
    summary:
      "參加桃園區市議員候選人李柏瑟的競選總部成立大會，簽署「反霸凌盟友證」，與柏瑟共同宣示守護孩子與校園安全的決心。貼文寫，未來將從校園安全、教育制度到通學環境全面推動改革，建立公正調處機制並推動教師行政減量；交通方面推動通學步道一校一改善，全面改革公車路網、讓桃園人告別幽靈公車，並加速推動捷運綠線、棕線及鐵路地下化建設。",
    policies: ["anti-bullying", "education-five", "bus-network-reform", "three-hubs-six-lines"],
    sources: [{ outlet: "黃世杰 Threads", title: "今天參加李柏瑟議員候選人的競選總部成立大會", url: "https://www.threads.com/@schuanglawyer/post/DfuVtmNE_j-", date: "2026-11-14" }],
  },
  {
    id: "2026-11-14-sweep-zhongli",
    date: "2026-11-14",
    kind: "visit",
    district: "中壢區",
    place: "中壢區",
    title: "和陳其邁在中壢區車隊掃街",
    summary:
      "前兩天預告 11/14 09:30 中壢區車隊掃街 ft. 高雄市陳其邁市長；當天貼文寫：「其邁緊緊緊kín！世杰遽遽遽giag！」感謝陳其邁市長一早到中壢陪他車掃，市長還特別準備個人應援小卡；他把握車掃空檔向其邁市長請益，包括桃園人最關心的產業發展、演唱會經濟，「都是我們必須努力追趕的領域」；在龍岡有非常多市民朋友出來打招呼。",
    policies: ["industry-four", "arts-culture-wave"],
    sources: [
      { outlet: "黃世杰 Threads", title: "其邁緊緊緊kín！世杰遽遽遽giag！", url: "https://www.threads.com/@schuanglawyer/post/DftxyfzI2j8", date: "2026-11-14" },
      { outlet: "黃世杰 Threads", title: "早上09:30 中壢區 ft. 陳其邁市長、傍晚17:00 龍潭區 ft. 張雅琳委員（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfsB7S8oyPe", date: "2026-11-14" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃繼續向前衝！11/14 中壢區、龍潭區車隊掃街（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfpQRs2o5gd", date: "2026-11-12" },
      { outlet: "黃世杰 Threads", title: "中壢區、龍潭區車隊掃街路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfpQodNI24D", date: "2026-11-12" },
    ],
  },
  {
    // 11/13 的直播貼文同時寫了 16:30、18:00 兩場，依場次分成兩筆
    id: "2026-11-13-sweep-zhongli",
    date: "2026-11-13",
    kind: "visit",
    district: "中壢區",
    place: "中壢區",
    title: "和沈伯洋在中壢區車隊掃街",
    summary:
      "11/11 預告「洋流號 X 團杰號｜中壢杰伴同行」，邀請直屬學弟、台北市長候選人沈伯洋來到他的家鄉，11/13 18:00-20:00 車掃，終點（中壢圖書館前）安排對談。當晚貼文寫：「我跟撲馬在大學認識，踏入學術界、投入公共事務。現在，在政治路上再次相遇。」「洋流點燃了大家的熱情。」午夜貼文寫：「今晚的桃園，對我們來說都很不同。」謝謝每一位用力朝他揮手、為他加油打氣的市民朋友。",
    sources: [
      { outlet: "黃世杰 Threads", title: "我跟撲馬在大學認識", url: "https://www.threads.com/@schuanglawyer/post/Dfr4LyMo0rZ", date: "2026-11-13" },
      { outlet: "黃世杰 Threads", title: "今晚的桃園，對我們來說都很不同", url: "https://www.threads.com/@schuanglawyer/post/DfsBuyII8Cd", date: "2026-11-14" },
      { outlet: "黃世杰 Threads", title: "直播中：中壢區車掃16:30 ft.黃偉哲市長＆18:00 ft. 撲馬沈伯洋", url: "https://www.threads.com/@schuanglawyer/post/DfrMCLMo5CI", date: "2026-11-13" },
      { outlet: "黃世杰 Threads", title: "洋流號 X 團杰號｜中壢杰伴同行（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DflQMmFmgyw", date: "2026-11-11" },
      { outlet: "黃世杰 Threads", title: "11/13 洋流杰伴車掃路線及打氣站（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DflwS7HiWJ9", date: "2026-11-11" },
      { outlet: "黃世杰 Threads", title: "車掃路線：南競辦公室→中壢圖書館（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfmihQYgOEZ", date: "2026-11-11" },
    ],
  },
  {
    id: "2026-11-13-sweep-qingpu",
    date: "2026-11-13",
    kind: "visit",
    district: "中壢區",
    place: "青埔、中壢",
    title: "和黃偉哲在青埔、中壢一帶車隊掃街",
    summary:
      "11/11 預告 11/13 16:30-17:30 杰伴大車掃在中壢，歡迎全糖市黃偉哲市長北上相挺。隔天貼文寫：「昨天偉哲市長特地北上，到青埔、中壢一帶陪我掃街。」黃偉哲送他竹蜻蜓，祝福「世杰一飛沖天、心想事成」；他也趁機向偉哲市長取經，未來能夠如何把台南的小黃公車經驗，轉化為真正適合桃園交通的一帖良方。",
    sources: [
      { outlet: "黃世杰 Threads", title: "謝謝大雄市長黃偉哲送我竹蜻蜓", url: "https://www.threads.com/@schuanglawyer/post/DftqLmGI6yg", date: "2026-11-14" },
      { outlet: "黃世杰 Threads", title: "直播中：中壢區車掃16:30 ft.黃偉哲市長＆18:00 ft. 撲馬沈伯洋", url: "https://www.threads.com/@schuanglawyer/post/DfrMCLMo5CI", date: "2026-11-13" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃在中壢，歡迎全糖市黃偉哲市長北上相挺（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfmcDMYknBi", date: "2026-11-11" },
    ],
  },
  {
    id: "2026-11-12-nankan-market",
    date: "2026-11-12",
    kind: "visit",
    district: "蘆竹區",
    place: "南崁市場",
    title: "到南崁市場向攤商、市民問好",
    summary:
      "前一天預告 11/12 早上 09:00-11:30 到南崁市場跟大家問好；當天貼文寫：「大選倒數16天，早上在南崁市場，感謝蘆竹市民跟攤商夥伴的熱烈支持」，一位大姊走近他說「加油，我家有十票」，也謝謝新住民姐妹帶路，認識許多在這片土地打拚的新住民頭家。他提到未來要升級蘆竹交通，加速完善捷運、公車與道路路網，提前規劃捷運綠線與南崁市區的接駁配套，還要擴充南崁市場周邊停車空間。",
    policies: ["three-hubs-six-lines", "bus-network-reform"],
    sources: [
      { outlet: "黃世杰 Threads", title: "大選倒數16天，早上在南崁市場", url: "https://www.threads.com/@schuanglawyer/post/Dfodzl0oyoz", date: "2026-11-12" },
      { outlet: "黃世杰 Threads", title: "南崁市場明天見（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Dflbu9rmqUk", date: "2026-11-11" },
    ],
  },
  {
    // 路線從中壢的南競辦公室出發、終點在中壢的南方莊園飯店，途經平鎮；地圖上依起終點歸中壢區
    id: "2026-11-11-sweep-zhongli",
    date: "2026-11-11",
    kind: "visit",
    district: "中壢區",
    place: "中壢區、平鎮區",
    title: "和莊瑞雄在中壢區、平鎮區車隊掃街",
    summary:
      "貼文寫：「今天下午來到中壢、平鎮，車隊行進的過程中，街道兩旁有許多用力揮手、大聲應援的市民朋友，整路幾乎都沒有少過。」感謝雄讚委員莊瑞雄幹事長相挺，他也注意到，除了支持者很熱情外，青年朋友比例非常多，其中更有不少年輕家長，特別帶著小朋友來為世杰加油。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天下午來到中壢、平鎮", url: "https://www.threads.com/@schuanglawyer/post/DfmxbDliVbb", date: "2026-11-11" },
      { outlet: "黃世杰 Threads", title: "直播中：2026黃世杰 中壢區、平鎮區車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DfmAp1ciUqV", date: "2026-11-11" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃明天來到中壢、平鎮，繼續衝刺！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfjFLaYj05c", date: "2026-11-10" },
      { outlet: "黃世杰 Threads", title: "車掃路線：南競辦公室→南方莊園飯店（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfjFMHxD80p", date: "2026-11-10" },
    ],
  },
  {
    // 貼文沒寫活動日期，使用者同意以發文日期（11/10）收錄
    id: "2026-11-10-tongji",
    date: "2026-11-10",
    kind: "event",
    title: "同濟會挺世杰大團結",
    summary:
      "貼文寫：「同舟共濟，杰伴同行！同濟會挺世杰大團結」，特別感謝後援會曾增賢主委、呂清祺副主委、廖敏榮榮譽主委、宋玉雲榮譽主委、商圈總會張永隆總會長以及所有同濟先進夥伴們，一起站出來給世杰力量。",
    sources: [{ outlet: "黃世杰 Threads", title: "同舟共濟，杰伴同行！同濟會挺世杰大團結", url: "https://www.threads.com/@schuanglawyer/post/DfkEU2fj44h", date: "2026-11-10" }],
  },
  {
    id: "2026-11-10-sweep-yangmei",
    date: "2026-11-10",
    kind: "visit",
    district: "楊梅區",
    place: "楊梅區",
    title: "在楊梅區車隊掃街",
    summary:
      "貼文寫：「楊梅的路我很熟悉，經過每一個地方，心裡都有市政藍圖浮現。」車掃途經幼獅工業區，想到未來要加速幼擴二期開發，帶動產業升級；車行過大成路，想起市場攤商朋友的託付，還有許多市民對於公車系統、軌道建設的期待；來到富岡，想起許多長輩殷切的眼神、許多想返鄉打拚的年輕人臉孔。",
    sources: [
      { outlet: "黃世杰 Threads", title: "楊梅的路我很熟悉，經過每一個地方，心裡都有市政藍圖浮現", url: "https://www.threads.com/@schuanglawyer/post/DfjVatdj0_t", date: "2026-11-10" },
      { outlet: "黃世杰 Threads", title: "直播中：2026黃世杰 楊梅區車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DfisG93j4BZ", date: "2026-11-10" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃下一站！楊梅接力，一路衝刺！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfgBDudo97y", date: "2026-11-09" },
      { outlet: "黃世杰 Threads", title: "楊梅區車掃路線規劃（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfgBDNDo4Te", date: "2026-11-09" },
    ],
  },
  {
    // 貼文沒寫活動日期，使用者同意以發文日期（11/9）收錄
    id: "2026-11-09-jci",
    date: "2026-11-09",
    kind: "event",
    title: "和青商夥伴同行",
    summary: "貼文寫：「青商夥伴投入社會公益的熱情，和世杰投身公共事務的初衷一致。」青年的力量，將是桃園向前衝刺的關鍵燃料。",
    sources: [{ outlet: "黃世杰 Threads", title: "青商夥伴投入社會公益的熱情，和世杰投身公共事務的初衷一致", url: "https://www.threads.com/@schuanglawyer/post/DfhgWtVCGvq", date: "2026-11-09" }],
  },
  {
    id: "2026-11-09-sweep-pingzhen",
    date: "2026-11-09",
    kind: "visit",
    district: "平鎮區",
    place: "平鎮區",
    title: "和張雅琳在平鎮區車隊掃街",
    summary:
      "貼文寫：「感謝平鎮的市民朋友，在風雨中杰伴同行」，早上的車掃路線途經他的母校中壢國小、復旦中學；有市民朋友請他在結婚書約上簽名；張雅琳委員前一天才從荷蘭回國，返台第一個行程就來陪同車掃。",
    sources: [
      { outlet: "黃世杰 Threads", title: "感謝平鎮的市民朋友，在風雨中杰伴同行", url: "https://www.threads.com/@schuanglawyer/post/DfgpxcKCRkL", date: "2026-11-09" },
      { outlet: "黃世杰 Threads", title: "直播中：2026黃世杰 平鎮區車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DfgG97oI5em", date: "2026-11-09" },
      { outlet: "黃世杰 Threads", title: "平鎮區杰伴大車掃，大家共下來！（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfdeS6jko_8", date: "2026-11-08" },
    ],
  },
  {
    id: "2026-11-08-daxi-support",
    date: "2026-11-08",
    kind: "event",
    district: "大溪區",
    place: "大溪後援會",
    title: "大溪後援會成立",
    summary:
      "貼文寫：「大溪後援會正式成立！」提到未來會加速推動捷運綠線延伸大溪、整合地方意見找出一條可行的路，改革公車系統，滿足市民通勤需求與觀光接駁效率，並務實引進專業經營團隊、完善醫療照護體系。感謝陳治文議員、大溪後援會江朝宗主委等人力挺。",
    policies: ["three-hubs-six-lines", "bus-network-reform", "better-healthcare"],
    sources: [{ outlet: "黃世杰 Threads", title: "大溪後援會正式成立！", url: "https://www.threads.com/@schuanglawyer/post/Dfe_8SDE_8_", date: "2026-11-08" }],
  },
  {
    id: "2026-11-08-show",
    date: "2026-11-08",
    kind: "media",
    place: "年代電視、YouTube「數字台灣」",
    title: "上謝金河的節目「數字台灣」",
    summary:
      "節目預告寫，和國際政經專家譚耀南同台，跟謝金河社長聊全球經濟與AI浪潮下的挑戰，並探討桃園的潛力與未來藍圖；播出時間是 11/8 晚上 20:00，收看平台是 50 台年代電視與 YouTube 頻道「數字台灣」。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今晚20:00，請鎖定「數字台灣」！世杰準備登場", url: "https://www.threads.com/@schuanglawyer/post/DfeS3V1GlPf", date: "2026-11-08" },
      { outlet: "YouTube", title: "數字台灣#HD640 洋流牽動選局 國門城市新篇章 謝金河 黃世杰 譚耀南", url: "https://www.youtube.com/watch?v=F1d12R5AFho", date: "2026-11-08" },
    ],
  },
  {
    id: "2026-11-08-danan-market",
    date: "2026-11-08",
    kind: "visit",
    district: "八德區",
    place: "大湳市場",
    title: "到大湳市場向攤商、市民問好",
    summary:
      "前一天預告早上 08:30 到大湳市場，跟攤商朋友、採買的市民請安問好；當天貼文寫：「今天是我第三次來到大湳市場」，有年輕人託付他解決八德的問題，也有客家鄉親用客語告訴他「愛支持自家人」。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天是我第三次來到大湳市場", url: "https://www.threads.com/@schuanglawyer/post/Dfd_YnYo4r-", date: "2026-11-08" },
      { outlet: "黃世杰 Threads", title: "倒數20天，感謝大湳市場給我滿滿熱情！", url: "https://www.threads.com/@schuanglawyer/post/Dfd1tq0iL9L", date: "2026-11-08" },
      { outlet: "黃世杰 Threads", title: "八德的市民朋友，明天大湳市場見（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/Dfa0Fb1Go8f", date: "2026-11-07" },
    ],
  },
  {
    id: "2026-11-07-medical-support",
    date: "2026-11-07",
    kind: "event",
    title: "醫藥團體後援會成立",
    summary:
      "貼文寫，醫師、中醫師、牙醫師、藥師、藥劑生及中西藥商等七大醫藥團體相挺，黃世杰醫藥團體後援會成立，開出「市政處方箋」：推動醫護安居專案、跟各醫事團體建立溝通平台、積極布局第二座醫學中心。",
    policies: ["better-healthcare"],
    sources: [{ outlet: "黃世杰 Threads", title: "醫界藥界大團結，開立市政處方箋", url: "https://www.threads.com/@schuanglawyer/post/DfcgM9qo-Nv", date: "2026-11-07" }],
  },
  {
    id: "2026-11-07-religious-support",
    date: "2026-11-07",
    kind: "event",
    title: "宗教後援會成立",
    summary:
      "貼文寫：「我的宗教後援會今天正式成立！」提到未來市府要做宗教團體最堅實的後盾，支持各地有特色的宗教活動與民俗祭典，協助無形文化資產的保存與傳承，也要結合宗教特色、地方觀光與城市行銷。",
    sources: [{ outlet: "黃世杰 Threads", title: "我的宗教後援會今天正式成立！", url: "https://www.threads.com/@schuanglawyer/post/DfcO-AnErXZ", date: "2026-11-07" }],
  },
  {
    id: "2026-11-07-you-wu-he",
    date: "2026-11-07",
    kind: "event",
    place: "游吾和議員聯合競選總部",
    title: "出席游吾和議員聯合競選總部成立大會",
    summary:
      "貼文寫，未來要繼續推進航空城建設，堅持三低一高原則與先建後遷原則，用專案解決搬遷各項問題；也要重新推動清大醫院BOT，積極導入醫療資源，全面提升大園整體醫療品質與急重症照顧能力。",
    policies: ["industry-four", "better-healthcare"],
    sources: [{ outlet: "黃世杰 Threads", title: "今天出席游吾和議員聯合競選總部成立大會", url: "https://www.threads.com/@schuanglawyer/post/Dfbqb7OklqS", date: "2026-11-07" }],
  },
  {
    id: "2026-11-06-night",
    date: "2026-11-06",
    kind: "event",
    title: "參加「沈麼啦！這慧贏！戒慎恐懼之夜」",
    summary:
      "晚上參加「沈麼啦！這慧贏！#戒慎恐懼之夜」並同步直播；隔天貼文寫，他在現場問大家知不知道什麼是幽靈馬車，「有搭過大眾運輸的桃園人，幾乎都知道什麼是幽靈公車」。",
    policies: ["bus-network-reform"],
    sources: [
      { outlet: "黃世杰 Threads", title: "現此時我在「沈麼啦！這慧贏！#戒慎恐懼之夜」", url: "https://www.threads.com/@schuanglawyer/post/DfZeRWzGqKX", date: "2026-11-06" },
      { outlet: "YouTube", title: "【直播】沈麼啦！這慧贏！戒慎恐懼之夜", url: "https://www.youtube.com/live/cUTXscd9vps", date: "2026-11-06" },
      { outlet: "黃世杰 Threads", title: "昨天我在戒慎恐懼之夜，問大家知不知道什麼是幽靈馬車？", url: "https://www.threads.com/@schuanglawyer/post/DfbPTC9iF1a", date: "2026-11-07" },
    ],
  },
  {
    id: "2026-11-06-sweep-luzhu",
    date: "2026-11-06",
    kind: "visit",
    district: "蘆竹區",
    place: "蘆竹區",
    title: "在蘆竹區車隊掃街",
    summary:
      "貼文寫，蘆竹區車掃時有市民帶著自己DIY的「4J號」宣傳車來加油；提到蘆竹從南崁、大竹到山腳、海湖，站出來的年輕人比例很高，未來要增加托育量能、升級捷運綠線周邊配套（整合接駁、公車、停車與共享運具），並強化南崁交流道周邊交通跟通學安全。",
    policies: ["friendly-childcare", "three-hubs-six-lines"],
    sources: [
      { outlet: "黃世杰 Threads", title: "衝刺最後一哩路，團杰讓桃園不一樣！", url: "https://www.threads.com/@schuanglawyer/post/DfY_Ee1iQ8L", date: "2026-11-06" },
      { outlet: "黃世杰 Threads", title: "蘆竹車掃出發囉！", url: "https://www.threads.com/@schuanglawyer/post/DfYa-kCCcWE", date: "2026-11-06" },
      { outlet: "黃世杰 Threads", title: "今日路線（車掃路線）", url: "https://www.threads.com/@schuanglawyer/post/DfYbGQjCQ9E", date: "2026-11-06" },
    ],
  },
  {
    id: "2026-11-05-sweep-pm",
    date: "2026-11-05",
    kind: "visit",
    district: "桃園區",
    place: "桃園區",
    title: "和鄭運鵬在桃園區車隊掃街",
    summary:
      "貼文寫：「今晚的桃園區星光熠熠✨感謝所有沿途守候、為我們加油的市民朋友！」提到早上有個年輕男生騎腳踏車全程緊跟，晚上還有一群小企鵝車隊，以及整晚在車隊旁陪跑的「陪跑超人」；鄭運鵬來陪同車掃，送黃世杰「凍蒜T」。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今晚的桃園區星光熠熠", url: "https://www.threads.com/@schuanglawyer/post/DfXWvaEicm_", date: "2026-11-05" },
      { outlet: "黃世杰 Threads", title: "直播中：2026黃世杰 桃園區車隊掃街（月月鳥＋企鵝阿爸）", url: "https://www.threads.com/@schuanglawyer/post/DfW7jEXI4Y7", date: "2026-11-05" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃，11/05 桃園區車隊掃街（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfTlYUKIwfm", date: "2026-11-04" },
      { outlet: "黃世杰 Threads", title: "更新明晚車掃路線（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfUTGn_iTaV", date: "2026-11-04" },
    ],
  },
  {
    id: "2026-11-05-sweep-am",
    date: "2026-11-05",
    kind: "visit",
    district: "桃園區",
    place: "桃園區",
    title: "和李正皓在桃園區車隊掃街",
    summary:
      "「杰伴車掃」啟動，李正皓陪同車掃。貼文寫：「雖然正值忙碌的上班時間，但我看見很多年輕市民來應援」，也看見一位坐在輪椅上的長輩，手裡緊握著大大的一號氣球。",
    sources: [
      { outlet: "黃世杰 Threads", title: "「杰伴車掃」啟動", url: "https://www.threads.com/@schuanglawyer/post/DfWYX2DCUmA", date: "2026-11-05" },
      { outlet: "黃世杰 Threads", title: "直播中：2026黃世杰 桃園區車隊掃街", url: "https://www.threads.com/@schuanglawyer/post/DfV0z_eIxcl", date: "2026-11-05" },
      { outlet: "黃世杰 Threads", title: "杰伴大車掃，11/05 桃園區車隊掃街（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfTlYUKIwfm", date: "2026-11-04" },
    ],
  },
  {
    id: "2026-11-04-show",
    date: "2026-11-04",
    kind: "media",
    place: "YouTube「一琪晚餐」",
    title: "上安琪的節目「一琪晚餐」",
    summary:
      "下午預告：「今晚要不要『一琪晚餐』？感謝安琪邀請，大家18:30不見不散」；節目中貼文寫：「跟安琪一起吃播中，今天帶新明牛肉麵來錄影」。節目完整版的標題寫到交通、敬老、育兒、醫療、科技等政見。",
    sources: [
      { outlet: "黃世杰 Threads", title: "跟安琪一起吃播中，今天帶新明牛肉麵來錄影", url: "https://www.threads.com/@schuanglawyer/post/DfUSXWuCZ8S", date: "2026-11-04" },
      { outlet: "YouTube", title: "【#一琪晚餐】2026.11.04完整版", url: "https://www.youtube.com/live/4C7fueQRnQ8", date: "2026-11-04" },
      { outlet: "黃世杰 Threads", title: "今晚要不要「一琪晚餐」？大家18:30不見不散（節目預告）", url: "https://www.threads.com/@schuanglawyer/post/DfT4Hfzie65", date: "2026-11-04" },
    ],
  },
  {
    id: "2026-11-04-dayuan-support",
    date: "2026-11-04",
    kind: "event",
    district: "大園區",
    place: "大園後援會",
    title: "參加大園後援會成立大會",
    summary:
      "貼文寫：「大園後援會正式成立！」提到未來將持續推進航空城建設，落實先建後遷、堅持三低一高的承諾；也要吸引頂尖醫學院合作、強化醫療服務跟量能，全力推動國2甲線銜接台61線，加速航青路、航城路提早開放，完善捷運支線與公車路網。游吾和議員、張佩芸議員候選人及大園後援會許阿鐘主任委員同行。",
    policies: ["industry-four", "better-healthcare", "bus-network-reform"],
    sources: [{ outlet: "黃世杰 Threads", title: "大園後援會正式成立！", url: "https://www.threads.com/@schuanglawyer/post/DfUQE7FEyFR", date: "2026-11-04" }],
  },
  {
    id: "2026-11-03-new-immigrants",
    date: "2026-11-03",
    kind: "event",
    title: "和莊競程、陳品安一起發表新住民政見",
    summary:
      "參加民進黨「新住民有力量」桃竹苗候選人新住民政見記者會，和新竹市長候選人莊競程、苗栗縣長候選人陳品安一起發表新住民政見；貼文寫，來自桃園的好朋友林桂金理事長特地把來自越南的祝福「椰子保溫壺」送給他。",
    policies: ["new-immigrants"],
    sources: [
      { outlet: "黃世杰 Threads", title: "新心共融 串聯國門", url: "https://www.threads.com/@schuanglawyer/post/DfReYQjk4Rg", date: "2026-11-03" },
      { outlet: "自由時報", title: "黃世杰、莊競程、陳品安合體 拋桃竹苗新住民政見", url: "https://news.ltn.com.tw/news/politics/breakingnews/5627753", date: "2026-11-03" },
    ],
  },
  {
    id: "2026-11-03-guishan",
    date: "2026-11-03",
    kind: "visit",
    district: "龜山區",
    place: "上龜山",
    title: "一早到上龜山向通勤的市民問好",
    summary:
      "前一天預告「明早我們通勤路上見」；當天貼文寫：「一早來到上龜山，感謝走路、騎車、開車經過的朋友，給我們熱情的招呼與鼓勵」。他提到龜山人口快速成長，跨縣市通勤台北、新北或到桃園市區時，交通壅塞、停車位不足與接駁問題亟需改善；未來要加速捷運棕線、推動「交通新治理」建立三級路網，並支持年輕家庭、提升托育量能跟服務。",
    policies: ["three-hubs-six-lines", "bus-network-reform", "friendly-childcare"],
    sources: [
      { outlet: "黃世杰 Threads", title: "一早來到上龜山，感謝走路、騎車、開車經過的朋友", url: "https://www.threads.com/@schuanglawyer/post/DfQ69eLk2lZ", date: "2026-11-03" },
      { outlet: "黃世杰 Threads", title: "龜山的朋友𠢕早", url: "https://www.threads.com/@schuanglawyer/post/DfQje7lEu4F", date: "2026-11-03" },
      { outlet: "黃世杰 Threads", title: "上龜山的市民朋友，明早我們通勤路上見（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfPA85Qmveb", date: "2026-11-02" },
    ],
  },
  {
    id: "2026-11-02-pusin",
    date: "2026-11-02",
    kind: "visit",
    district: "楊梅區",
    place: "星巴克楊梅埔心門市前",
    title: "清晨在楊梅埔心向上班上課的市民問好",
    summary: "前一天預告早上 7 點在星巴克楊梅埔心門市前（楊梅區中山北路二段）向經過的市民問好；當天貼文寫：「楊梅的市民朋友早安☀️我在埔心星巴克前，跟大家請安問好！」",
    sources: [
      { outlet: "黃世杰 Threads", title: "楊梅的市民朋友早安，我在埔心星巴克前，跟大家請安問好", url: "https://www.threads.com/@schuanglawyer/post/DfN4TDOEvEZ", date: "2026-11-02" },
      { outlet: "黃世杰 Threads", title: "分享給上班上課會經過埔心的朋友（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfMeFWSCdD8", date: "2026-11-01" },
    ],
  },
  {
    id: "2026-11-01-huang-chiung-hui",
    date: "2026-11-01",
    kind: "event",
    district: "桃園區",
    place: "黃瓊慧議員競選總部",
    title: "參加黃瓊慧議員競選總部成立大會",
    summary: "參加黃瓊慧議員競選總部成立大會，貼文寫：「看見許多在地鄉親前來力挺，緊握著我們的雙手給予鼓勵」。",
    sources: [{ outlet: "黃世杰 Threads", title: "今天在黃瓊慧議員競選總部成立大會", url: "https://www.threads.com/@schuanglawyer/post/DfMsxKBifC8", date: "2026-11-01" }],
  },
  {
    id: "2026-11-01-bade",
    date: "2026-11-01",
    kind: "event",
    district: "八德區",
    place: "八德",
    title: "參加呂林小鳳議員競選總部成立大會",
    summary: "到八德參加呂林小鳳議員競選總部成立大會，提到將攜手推動八德大翻轉，全面加速捷運綠線與三鶯線延伸、第二交流道及生活圈六號道路，並爭取醫學中心級醫療。",
    sources: [{ outlet: "黃世杰 Threads", title: "今天來到八德，參加呂林小鳳議員競選總部成立大會", url: "https://www.threads.com/@schuanglawyer/post/DfMBy-QE9xs", date: "2026-11-01" }],
  },
  {
    id: "2026-11-01-zhongzhen-market",
    date: "2026-11-01",
    kind: "visit",
    district: "平鎮區",
    place: "忠貞市場",
    title: "和太太到忠貞市場掃街",
    summary: "參選後第二次到忠貞市場，攤商跟市民反映交通管制讓大家無法好好做生意；他提到可以思考延長龍岡米干節時間、舉辦更多元活動。中壢區、平鎮區多位議員陪同。",
    sources: [
      { outlet: "黃世杰 Threads", title: "忠貞市場是我跟老婆平常就愛逛的地方", url: "https://www.threads.com/@schuanglawyer/post/DfLvZTjExce", date: "2026-11-01" },
      { outlet: "黃世杰 Threads", title: "感謝老婆、企鵝阿姆來陪我掃忠貞市場", url: "https://www.threads.com/@schuanglawyer/post/DfLX3pFEgsF", date: "2026-11-01" },
    ],
  },
  {
    id: "2026-10-31-guishan",
    date: "2026-10-31",
    kind: "event",
    district: "龜山區",
    place: "陳雅倫議員聯合後援會成立大會",
    title: "出席陳雅倫議員聯合後援會成立大會",
    summary: "走進陳雅倫議員聯合後援會成立大會，提到要優化公車路線與捷運串聯，並活用土地引進 AI 科技產業。",
    sources: [{ outlet: "黃世杰 Threads", title: "今天走進陳雅倫議員聯合後援會成立大會", url: "https://www.threads.com/@schuanglawyer/post/DfJel5lk88K", date: "2026-10-31" }],
  },
  {
    id: "2026-10-30-paper-windmill",
    date: "2026-10-30",
    kind: "event",
    title: "參加紙風車劇團「蕃薯森林奇遇記」",
    summary: "週五晚上參加紙風車劇團的親子演出，貼文寫：「我會繼續努力，打造友善育兒環境、豐富的藝文生活」。",
    sources: [{ outlet: "黃世杰 Threads", title: "快樂的週五夜，企鵝阿爸世杰來參加紙風車劇團「蕃薯森林奇遇記」", url: "https://www.threads.com/@schuanglawyer/post/DfHwdA2k3oM", date: "2026-10-30" }],
  },
  {
    id: "2026-10-30-dayuan-market",
    date: "2026-10-30",
    kind: "visit",
    district: "大園區",
    place: "大園公有零售市場",
    title: "到大園市場向攤商、市民問好",
    summary:
      "前一天預告會和游吾和議員及在地夥伴到大園公有零售市場，向辛勞的攤商、買菜的市民問好；當天貼文寫：「世杰今天來到大園市場，感受到很多最疼惜我的大哥大姐們的熱情」，並談到航空城產業與補足沿海、南桃園的醫療缺口。",
    policies: ["industry-four", "better-healthcare"],
    sources: [
      { outlet: "黃世杰 Threads", title: "世杰今天來到大園市場", url: "https://www.threads.com/@schuanglawyer/post/DfGq-1AiQC2", date: "2026-10-30" },
      { outlet: "黃世杰 Threads", title: "我在大園市場，感謝鄉親送我好彩頭", url: "https://www.threads.com/@schuanglawyer/post/DfGWEZmCBZL", date: "2026-10-30" },
      { outlet: "黃世杰 Threads", title: "杰伴逛市場，明早08:30大園市場來相見（行程預告）", url: "https://www.threads.com/@schuanglawyer/post/DfEh8U-iSDF", date: "2026-10-29" },
    ],
  },
  {
    id: "2026-10-29-show",
    date: "2026-10-29",
    kind: "media",
    place: "YouTube「94要客訴」",
    title: "上陳柏惟的節目",
    summary: "節目預告寫：無論是大家關心的交通、產業，或是育兒的實質支持，都已經有清晰的藍圖。",
    sources: [
      { outlet: "黃世杰 Threads", title: "今天上立院榮顧陳柏惟節目", url: "https://www.threads.com/@schuanglawyer/post/DfFSfv_iOyL", date: "2026-10-29" },
      { outlet: "黃世杰 Threads", title: "明晚18:00，跟立院榮譽顧問陳柏惟聊聊對桃園的願景（節目預告）", url: "https://www.threads.com/@schuanglawyer/post/DfCi0Pymj60", date: "2026-10-28" },
    ],
  },
  {
    id: "2026-10-28-matsu",
    date: "2026-10-28",
    kind: "visit",
    district: "outside",
    place: "連江縣馬祖南竿",
    title: "前往馬祖南竿",
    summary:
      "一早到南竿介壽獅子市場品嚐在地早餐、跟鄉親和攤商問好，到馬祖玄天宮、馬祖境天后宮參香祈福，拜訪桃園市民在馬祖投資的企業，並到年輕人開設的咖啡廳聆聽青年朋友的意見。",
    policies: ["matsu-exchange"],
    sources: [{ outlet: "黃世杰 Threads", title: "有人問我，為什麼要大老遠跑一趟馬祖？", url: "https://www.threads.com/@schuanglawyer/post/DfCFywSE6rq", date: "2026-10-28" }],
  },
  {
    id: "2026-10-28-longgang",
    date: "2026-10-28",
    kind: "visit",
    district: "中壢區",
    place: "龍岡地下道",
    title: "和彭俊豪、黃崇真議員到龍岡地下道",
    summary: "來到曾經一個月開出三千張罰單的龍岡地下道，提出要推動科技執法合理化。",
    policies: ["fair-traffic-enforcement"],
    sources: [{ outlet: "黃世杰 Threads", title: "世杰跟彭俊豪議員、黃崇真議員，來到曾經一個月開出三千張罰單的龍岡地下道", url: "https://www.threads.com/@schuanglawyer/post/DfBljBsiIEk", date: "2026-10-28" }],
  },
  // 10/28 以前：官方帳號讀不到，依主流媒體報導整理
  {
    id: "2026-10-26-1",
    date: "2026-10-26",
    kind: "event",
    district: "平鎮區",
    place: "平鎮區",
    title: "出席王珮毓、劉仁照競選總部成立大會",
    summary: "接連前往龍潭、平鎮，出席市議員王珮毓及劉仁照的競選總部成立大會，提到平鎮臨時車站周邊動線與鐵路地下化的交通配套。",
    sources: [
      { outlet: "自由時報", title: "黃世杰連趕龍潭、平鎮3場競總成立 喊話桃園市政不能再空轉", url: "https://news.ltn.com.tw/news/politics/breakingnews/5619349", date: "2026-10-26" },
      { outlet: "聯合報", title: "桃園市長參選人黃世杰：市政不能再空轉 要回應市民實際需求", url: "https://udn.com/news/story/124652/9837929", date: "2026-10-26" },
    ],
  },
  {
    id: "2026-10-26-2",
    date: "2026-10-26",
    kind: "event",
    district: "龍潭區",
    place: "龍潭區",
    title: "出席龍潭區議員候選人張贊聞競選總部成立大會",
    summary: "為市議員參選人張贊聞站台，提到加速推動龍科三期、桃竹苗大矽谷計畫。",
    sources: [
      { outlet: "自由時報", title: "黃世杰連趕龍潭、平鎮3場競總成立 喊話桃園市政不能再空轉", url: "https://news.ltn.com.tw/news/politics/breakingnews/5619349", date: "2026-10-26" },
    ],
  },
  {
    id: "2026-10-26-3",
    date: "2026-10-26",
    kind: "event",
    district: "龜山區",
    place: "桃園龜山顯安巖祖師廟",
    title: "出席顯應祖師文化祭暨總統匾書揭匾典禮",
    summary: "與民進黨秘書長徐國勇共同為總統致贈的匾額揭匾，致詞談龜山 A7 重劃區的交通、公共設施與托育服務。",
    sources: [
      { outlet: "聯合報", title: "龜山人口暴增 黃世杰：捷運接駁、學校托育要加速", url: "https://udn.com/news/story/124652/9837348", date: "2026-10-26" },
      { outlet: "中時新聞網", title: "黃世杰赴顯安巖見證總統贈匾 談龜山A7交通、托育發展", url: "https://www.chinatimes.com/realtimenews/20261026001259-260407", date: "2026-10-26" },
    ],
  },
  {
    id: "2026-10-25-1",
    date: "2026-10-25",
    kind: "event",
    district: "中壢區",
    place: "中壢美豐福德祠",
    title: "彭俊豪與黃世杰聯合競選總部成立大會",
    summary: "中壢區議員彭俊豪與市長候選人黃世杰的聯合競選總部成立大會，在中壢美豐福德祠舉辦。",
    sources: [
      { outlet: "自由時報", title: "「中壢周杰倫」彭俊豪聯合競選成立 余天站台高歌、王義川力挺", url: "https://news.ltn.com.tw/news/politics/breakingnews/5618515", date: "2026-10-25" },
      { outlet: "ETtoday", title: "選戰倒數33天！黃世杰接連站台議員競總　喊話讓桃園重新動起來", url: "https://www.ettoday.net/news/20261025/3260813.htm", date: "2026-10-25" },
    ],
  },
  {
    id: "2026-10-25-2",
    date: "2026-10-25",
    kind: "event",
    district: "蘆竹區",
    place: "蘆竹區仁愛路一段",
    title: "出席胡家智競選總部成立大會",
    summary: "蘆竹區議員參選人胡家智的競選總部在蘆竹區仁愛路一段成立，黃世杰到場助講，表示公車路線應全面翻新、「告別幽靈公車」。",
    policies: ["bus-network-reform"],
    sources: [
      { outlet: "聯合報", title: "出席新人競總成立 黃世杰喊告別幽靈公車、市黨部主委催票怒批張善政", url: "https://udn.com/news/story/124652/9836008", date: "2026-10-25" },
    ],
  },
  {
    id: "2026-10-25-3",
    date: "2026-10-25",
    kind: "event",
    district: "龜山區",
    place: "龜山區",
    title: "出席龜山區市議員參選人李宗豪聯合競選總部成立大會",
    summary: "當天連跑 4 場議員參選人的競選總部成立大會，其中一場在龜山區。",
    sources: [
      { outlet: "中時新聞網", title: "桃園人羨慕演唱會！黃世杰拋公私合建展演館", url: "https://www.chinatimes.com/realtimenews/20261025002130-260407", date: "2026-10-25" },
    ],
  },
  {
    id: "2026-10-25-4",
    date: "2026-10-25",
    kind: "event",
    district: "桃園區",
    place: "桃園區",
    title: "出席桃園區市議員參選人黃家齊聯合競選總部成立大會",
    summary: "當天連跑 4 場議員參選人的競選總部成立大會，其中一場在桃園區。",
    sources: [
      { outlet: "中時新聞網", title: "桃園人羨慕演唱會！黃世杰拋公私合建展演館", url: "https://www.chinatimes.com/realtimenews/20261025002130-260407", date: "2026-10-25" },
    ],
  },
  {
    id: "2026-10-21-1",
    date: "2026-10-21",
    kind: "event",
    district: "中壢區",
    place: "中壢",
    title: "出席與市議員魏筠的中壢聯合競總成立",
    summary: "表示會持續透過市場掃街、路口拜票及地方座談等方式爭取支持。",
    sources: [
      {
        outlet: "中央社",
        title: "選戰倒數階段　黃世杰持續深入桃園各區尋求支持",
        url: "https://tw.news.yahoo.com/%E9%81%B8%E6%88%B0%E5%80%92%E6%95%B8%E9%9A%8E%E6%AE%B5-%E9%BB%83%E4%B8%96%E6%9D%B0%E6%8C%81%E7%BA%8C%E6%B7%B1%E5%85%A5%E6%A1%83%E5%9C%92%E5%90%84%E5%8D%80%E5%B0%8B%E6%B1%82%E6%94%AF%E6%8C%81-%E5%9C%96-063333390.html",
        date: "2026-10-21",
      },
      { outlet: "自由時報", title: "聯合競總成立 黃世杰、魏筠共推中壢發展", url: "https://news.ltn.com.tw/news/Taoyuan/paper/1775544", date: "2026-10-22" },
    ],
  },
  {
    id: "2026-10-18-1",
    date: "2026-10-18",
    kind: "event",
    district: "桃園區",
    place: "桃園區朝陽公園",
    title: "北區競選總部成立大會",
    summary: "北區競選總部成立大會晚間在桃園區朝陽公園登場，行政院秘書長張惇涵到場致詞。",
    policies: ["bus-network-reform"],
    sources: [
      { outlet: "ETtoday", title: "黃世杰北區競選成立拋「交通新治理」 張惇涵：桃園進步不能再等", url: "https://www.ettoday.net/news/20261018/3256964.htm", date: "2026-10-18" },
      { outlet: "聯合報", title: "北桃園競總成立破萬人 黃世杰猛攻桃園交通再邀張善政辯論", url: "https://udn.com/news/story/124652/9822500", date: "2026-10-18" },
    ],
  },
  {
    id: "2026-10-17-1",
    date: "2026-10-17",
    kind: "event",
    district: "中壢區",
    place: "中原文創園區",
    title: "客家後援會成立大會",
    summary: "客家後援會在中原文創園區舉行成立大會，他表示要讓客語回到日常生活。",
    policies: ["hakka-language"],
    sources: [
      { outlet: "自由時報", title: "我是客家人！黃世杰：大家對客語感情還在 有機會把語言找回來", url: "https://news.ltn.com.tw/news/politics/breakingnews/5609721", date: "2026-10-17" },
      { outlet: "聯合報", title: "客語演說引迴響！出席客家後援會 黃世杰：讓客語回到日常生活", url: "https://udn.com/news/story/124652/9821178", date: "2026-10-17" },
    ],
  },
  {
    id: "2026-10-16-lawyers",
    date: "2026-10-16",
    kind: "event",
    title: "律師後援會成立大會",
    summary: "晚間舉辦律師後援會成立大會，法律界人士齊聚力挺；10 月 28 日的貼文寫：「感謝站出來推薦的每一位律師先進」。",
    sources: [
      { outlet: "中時新聞網", title: "律師後援會成立！法律界重量級人士齊聚挺黃世杰 盼以專業治理讓桃園動起來", url: "https://www.chinatimes.com/realtimenews/20261017002415-260407", date: "2026-10-17" },
      { outlet: "黃世杰 Threads", title: "律師後援會成立！推薦專業又在地的黃世杰", url: "https://www.threads.com/@schuanglawyer/post/DfBQBTfiH64", date: "2026-10-28" },
    ],
  },
  {
    id: "2026-10-14-1",
    date: "2026-10-14",
    kind: "visit",
    district: "八德區",
    place: "八德置地廣場、大湳市場",
    title: "到八德置地廣場、大湳市場拜票",
    summary: "清晨在置地廣場前路口向民眾問候，再到大湳市場拜票，並提出治安 4 大主張。",
    policies: ["public-safety-four"],
    sources: [
      { outlet: "自由時報", title: "黃世杰提治安4大主張 不讓桃園成為毒品與治安破口", url: "https://news.ltn.com.tw/news/politics/breakingnews/5605965", date: "2026-10-14" },
      { outlet: "壹蘋新聞網", title: "黃世杰八德掃街拜票！　關切八德命案籲速釐清與毒品關聯", url: "https://news.nextapple.com/politics/20261014/302E7E40910EB6327BC2462B34874724", date: "2026-10-14" },
    ],
  },
  {
    id: "2026-10-12-1",
    date: "2026-10-12",
    kind: "visit",
    district: "蘆竹區",
    place: "蘆竹區南崁特力屋前路口",
    title: "啟動第 2 輪地毯式拜票，在南崁路口向市民問候",
    summary: "清晨 7 點在南崁特力屋前路口向晨運、通勤的市民問候。",
    sources: [
      { outlet: "自由時報", title: "網友諧音梗叫「四姐」 黃世杰蘆竹拜票：服務桃園的心都一樣", url: "https://news.ltn.com.tw/news/Taoyuan/breakingnews/5603274", date: "2026-10-12" },
      { outlet: "新頭殼", title: "連續兩天跑桃園蘆竹！ 綠市長候選人黃世杰今晨在南崁路口率眾拜票", url: "https://newtalk.tw/news/view/2026-10-12/1064934", date: "2026-10-12" },
    ],
  },
  {
    id: "2026-10-11-1",
    date: "2026-10-11",
    kind: "event",
    district: "蘆竹區",
    place: "蘆竹",
    title: "出席市議員許清順聯合競選總部成立造勢大會",
    summary: "談到捷運綠線分段通車後的接駁，提出把公車路網分成幹線、生活圈與城鄉末端接駁三級。",
    policies: ["bus-network-reform"],
    sources: [
      { outlet: "聯合報", title: "桃捷綠線通車倒數 黃世杰提三級公車路網補足接駁", url: "https://udn.com/news/story/124652/9807461", date: "2026-10-11" },
      { outlet: "新頭殼", title: "連續兩天跑桃園蘆竹！ 綠市長候選人黃世杰今晨在南崁路口率眾拜票", url: "https://newtalk.tw/news/view/2026-10-12/1064934", date: "2026-10-12" },
    ],
  },
  {
    id: "2026-10-10-1",
    date: "2026-10-10",
    kind: "event",
    district: "桃園區",
    place: "桃園市政府前廣場",
    title: "出席桃園市國慶升旗典禮",
    summary: "在市議員黃家齊、黃瓊慧等人陪同下，到桃園市政府前廣場出席國慶升旗典禮。",
    sources: [
      { outlet: "中時新聞網", title: "2大咖同台國慶升旗 黃世杰邀張善政辯論桃園願景", url: "https://www.chinatimes.com/realtimenews/20261010001031-260407", date: "2026-10-10" },
    ],
  },
  {
    id: "2026-10-03-1",
    date: "2026-10-03",
    kind: "event",
    district: "中壢區",
    place: "中壢區",
    title: "南區競選總部成立大會",
    summary: "晚間在中壢區舉辦南區競選總部成立大會，總統賴清德、行政院長卓榮泰到場。",
    sources: [
      { outlet: "中央社", title: "黃世杰南區競總成立　總統：年輕有活力市長最適合桃園", url: "https://www.cna.com.tw/news/aipl/202610030201.aspx", date: "2026-10-03" },
      { outlet: "ETtoday", title: "黃世杰南區競總成立　賴清德授戰旗籲桃園動起來「讓世杰來加速」", url: "https://www.ettoday.net/news/20261003/3248589.htm", date: "2026-10-03" },
    ],
  },
  {
    id: "2026-10-03-2",
    date: "2026-10-03",
    kind: "event",
    district: "平鎮區",
    place: "台鐵平鎮臨時站",
    title: "台鐵平鎮臨時站通車，與交通部長陳世凱搭車抵達",
    summary: "上午與交通部長陳世凱從中壢車站搭 1139 次電聯車到平鎮車站，參加通車典禮。",
    sources: [
      { outlet: "三立新聞網", title: "台鐵平鎮臨時站通車！黃世杰與陳世凱搭車進站：公共建設是跨任期接力賽", url: "https://www.setn.com/ampnews/1916707", date: "2026-10-03" },
    ],
  },
  {
    id: "2026-10-02-1",
    date: "2026-10-02",
    kind: "visit",
    district: "龜山區",
    place: "龜山顯安巖顯應祖師廟",
    title: "與總統賴清德參拜龜山顯安巖顯應祖師廟",
    summary: "總統賴清德陪同他參拜龜山顯安巖顯應祖師廟。",
    sources: [
      { outlet: "中央社", title: "賴總統陪黃世杰桃園參拜　喊話市議員也要全壘打", url: "https://www.cna.com.tw/news/aipl/202610020134.aspx", date: "2026-10-02" },
    ],
  },
  {
    id: "2026-09-26-1",
    date: "2026-09-26",
    kind: "visit",
    district: "復興區",
    place: "復興區上巴陵、加拉文健站、溪口台",
    title: "與謝卓儒深入復興區部落座談、參與義診",
    summary: "在上巴陵舉辦部落座談，到加拉文健站參與中醫師義診，再到溪口台與族人座談；泰雅耆老當場賜他泰雅名字「Masing」。",
    policies: ["indigenous-four"],
    sources: [
      { outlet: "ETtoday", title: "黃世杰深入復興原鄉拚選票　獲耆老賜名「Masing」期勇於接受挑戰", url: "https://www.ettoday.net/news/20260927/3244586.htm", date: "2026-09-27" },
      { outlet: "自由時報", title: "泰雅耆老賜名「破石者」 黃世杰：提醒自己有突破困難的精神", url: "https://news.ltn.com.tw/news/Taoyuan/breakingnews/5587994", date: "2026-09-27" },
      { outlet: "黃世杰 Threads", title: "上個月，我跟卓儒一起到復興區海拔最高的上巴陵部落（事後回顧）", url: "https://www.threads.com/@schuanglawyer/post/DfJs1NVE8Ob", date: "2026-10-31" },
    ],
  },
  {
    id: "2026-09-22-1",
    date: "2026-09-22",
    kind: "visit",
    district: "大溪區",
    place: "大溪老茶廠",
    title: "陪前總統蔡英文走訪大溪老茶廠",
    summary: "化身桃園在地嚮導，陪前總統蔡英文走訪大溪老茶廠，並提出用「心桃園品牌力」整合 13 區觀光。",
    sources: [
      { outlet: "自由時報", title: "黃世杰化身在地嚮導！蔡英文重返大溪老茶廠喊話「我都選上總統，市長你也要選上」", url: "https://news.ltn.com.tw/news/politics/breakingnews/5582575", date: "2026-09-22" },
    ],
  },
  {
    id: "2026-09-20-1",
    date: "2026-09-20",
    kind: "visit",
    district: "中壢區",
    place: "中壢觀光夜市",
    title: "與沈伯洋到中壢觀光夜市掃街",
    summary: "晚上和台北市長參選人沈伯洋到中壢觀光夜市掃街，行政院秘書長張惇涵與多名市議員、議員參選人同行。",
    sources: [
      { outlet: "自由時報", title: "沈伯洋合體黃世杰中壢觀光夜市掃街 淡季迎人潮 商家坦言超振奮", url: "https://news.ltn.com.tw/news/politics/breakingnews/5580618", date: "2026-09-20" },
      { outlet: "中央社", title: "沈伯洋合體桃園市長參選人黃世杰　支持者擠爆中壢夜市", url: "https://www.cna.com.tw/news/aipl/202609200220.aspx", date: "2026-09-20" },
    ],
  },
  {
    id: "2026-09-17-1",
    date: "2026-09-17",
    kind: "visit",
    district: "中壢區",
    place: "中壢華勛市場",
    title: "到中壢華勛市場掃街拜票",
    summary: "先後到中壢華勛市場和八德公有市場掃街拜票，允諾研議設置市場服務員、寬列市場改善經費。",
    policies: ["traditional-markets"],
    sources: [
      { outlet: "聯合報", title: "改善桃園傳統市場環境 綠營黃世杰允研議市場服務員", url: "https://udn.com/news/story/124652/9761759", date: "2026-09-17" },
    ],
  },
  {
    id: "2026-09-17-2",
    date: "2026-09-17",
    kind: "visit",
    district: "八德區",
    place: "八德公有市場",
    title: "到八德公有市場掃街拜票",
    summary: "同一天從中壢華勛市場轉往八德公有市場掃街拜票；垃圾費隨袋徵收在沒有達成共識前會暫緩推動。",
    policies: ["traditional-markets", "garbage-fee-consensus"],
    sources: [
      { outlet: "壹蘋新聞網", title: "黃世杰市場拜票 提出寬列市場改善經費、設置市場服務員政見", url: "https://news.nextapple.com/politics/20260917/6EA27B1953F22F95F80E194E4B11C3B2", date: "2026-09-17" },
      { outlet: "聯合報", title: "改善桃園傳統市場環境 綠營黃世杰允研議市場服務員", url: "https://udn.com/news/story/124652/9761759", date: "2026-09-17" },
    ],
  },
  {
    id: "2026-09-09-1",
    date: "2026-09-09",
    kind: "visit",
    district: "觀音區",
    place: "觀音愛心家園",
    title: "與何志偉走訪觀音愛心家園，和學員製作中秋禮盒",
    summary: "和總統府副秘書長何志偉走訪觀音愛心家園，與學員一起製作中秋禮盒，各自訂購五十盒。",
    sources: [{ outlet: "自由時報", title: "黃世杰挺庇護工場 化身推銷員", url: "https://news.ltn.com.tw/news/life/paper/1770097", date: "2026-09-10" }],
  },
  {
    id: "2026-09-06-1",
    date: "2026-09-06",
    kind: "event",
    place: "新勢公園（中壢、平鎮區交界）",
    title: "副總統蕭美琴陪同參加民進黨 40 周年黨慶健走",
    summary: "民進黨桃園市黨部在新勢公園舉行「作伙同行 迎向肆拾」40 周年黨慶健走造勢，副總統蕭美琴陪同。",
    sources: [
      { outlet: "中央社", title: "陪同黃世杰健走造勢　副總統：相信他能翻轉桃園", url: "https://www.cna.com.tw/news/aloc/202609060086.aspx", date: "2026-09-06" },
    ],
  },
  {
    id: "2026-08-30-1",
    date: "2026-08-30",
    kind: "visit",
    district: "桃園區",
    place: "桃園觀光夜市",
    title: "到桃園觀光夜市掃街拜票",
    summary: "晚上偕同議員參選人到桃園觀光夜市掃街拜票，表示要讓夜市升級，並和景福宮、桃園藝文特區等地串連。",
    sources: [
      { outlet: "自由時報", title: "翻轉桃園觀光！黃世杰拋「夜市升級」：國內外觀光客必訪景點", url: "https://news.ltn.com.tw/news/Taoyuan/breakingnews/5557534", date: "2026-08-30" },
    ],
  },
  {
    id: "2026-08-27-1",
    date: "2026-08-27",
    kind: "visit",
    district: "桃園區",
    place: "新永和市場",
    title: "到新永和市場掃街拜票",
    summary: "上午到新永和市場掃街拜票，主張整合捷運、停車及接駁，改善商圈交通。",
    sources: [
      { outlet: "匯流新聞網", title: "黃世杰新永和市場掃街　主張整合捷運、停車及接駁改善商圈交通", url: "https://cnews.com.tw/262170827a06/", date: "2026-08-27" },
    ],
  },
  {
    id: "2026-08-26-1",
    date: "2026-08-26",
    kind: "visit",
    district: "中壢區",
    place: "中壢區內壢市場、福海宮",
    title: "到內壢市場掃街拜票，先到福海宮參拜",
    summary: "表示會和中央合作追蹤鐵路地下化進度，推動內壢與中壢工業區轉型為「智慧產業園區」。",
    sources: [
      { outlet: "自由時報", title: "黃世杰內壢掃街 主打鐵路地下化、推動智慧產業園區", url: "https://news.ltn.com.tw/news/politics/breakingnews/5553138", date: "2026-08-26" },
    ],
  },
  {
    id: "2026-08-22-1",
    date: "2026-08-22",
    kind: "event",
    district: "楊梅區",
    place: "楊梅區瑞塘市民活動中心",
    title: "出席謝卓儒問政說明會",
    summary: "晚上出席山地原住民市議員參選人謝卓儒的問政說明會，提出原民政策藍圖，主張讓資源回到族人手上。",
    policies: ["indigenous-four"],
    sources: [
      { outlet: "匯流新聞網", title: "讚謝卓儒第一線服務經驗豐　黃世杰拋原民政策藍圖讓資源回到族人手上", url: "https://cnews.com.tw/250260823a03/", date: "2026-08-23" },
    ],
  },
  {
    id: "2026-08-19-1",
    date: "2026-08-19",
    kind: "visit",
    district: "中壢區",
    place: "中壢新明市場",
    title: "到中壢新明市場掃街，關注市場改建",
    summary: "上午到新明市場問候鄉親、聽取改建建言，他認為現行改建方案還有很大改善空間。",
    policies: ["traditional-markets"],
    sources: [
      { outlet: "自由時報", title: "中壢掃街關注新明市場改建 民進黨黃世杰：現行方案還有很大改善空間", url: "https://news.ltn.com.tw/news/politics/breakingnews/5545117", date: "2026-08-19" },
    ],
  },
  {
    id: "2026-08-05-1",
    date: "2026-08-05",
    kind: "event",
    district: "大溪區",
    place: "大溪",
    title: "連兩天參加「大溪大禧」關聖帝君聖誕慶典遶境",
    summary: "從前一晚到隔天早上都在大溪參加關聖帝君聖誕慶典和遶境，他說「越在地越國際」。",
    sources: [
      { outlet: "聯合報", title: "連兩天參加「大溪大禧」關聖帝君誕辰慶典遶境 黃世杰：越在地越國際", url: "https://udn.com/news/story/124652/9674457", date: "2026-08-06" },
    ],
  },
  {
    id: "2026-08-04-1",
    date: "2026-08-04",
    kind: "visit",
    district: "新屋區",
    place: "新屋區",
    title: "到新屋區了解農民高溫作業",
    summary: "下午前往新屋區實地了解農民高溫作業情形，親自體驗水冷服、空調服等抗高溫裝備。",
    policies: ["farmer-heat-relief"],
    sources: [
      { outlet: "聯合報", title: "實地了解高溫作業困境 黃世杰盼推動防熱設備補助守護農友", url: "https://udn.com/news/story/124652/9670749", date: "2026-08-04" },
    ],
  },
  {
    id: "2026-08-03-1",
    date: "2026-08-03",
    kind: "event",
    district: "龜山區",
    place: "國立體育大學",
    title: "出席國立體育大學校長就職典禮",
    summary: "出席體大第十二任校長就職典禮，提出推動全民運動、健全選手照顧網、打造國際運動品牌三大核心政見。",
    policies: ["sports-city"],
    sources: [{ outlet: "自由時報", title: "體大校長交接 黃世杰拋體育3政見", url: "https://news.ltn.com.tw/news/politics/paper/1765333", date: "2026-08-04" }],
  },
  {
    id: "2026-08-03-2",
    date: "2026-08-03",
    kind: "visit",
    district: "八德區",
    place: "八德區東勇黃昏市場",
    title: "到八德東勇黃昏市場掃街拜票",
    summary: "傍晚由在地市議員與議員參選人陪同掃街拜票，表示要加速捷運綠線施工，並完善公車路網與捷運接駁。",
    sources: [
      { outlet: "自由時報", title: "黃世杰八德東勇黃昏市場掃街 攜手在地團隊拚八德建設", url: "https://news.ltn.com.tw/news/Taoyuan/breakingnews/5527500", date: "2026-08-04" },
    ],
  },
  {
    id: "2026-07-30-1",
    date: "2026-07-30",
    kind: "visit",
    district: "楊梅區",
    place: "楊梅市場、錫福宮",
    title: "到楊梅市場掃街，在錫福宮參香祈福",
    summary: "上午由市議員鄭淑方、議員參選人項柏翰陪同到楊梅市場掃街，再到錫福宮參香祈福，並談到敬老卡。",
    policies: ["senior-card-plus"],
    sources: [
      { outlet: "聯合報", title: "赴楊梅市場掃街談敬老卡 黃世杰喊話張善政：出面說明政策規畫", url: "https://udn.com/news/story/124652/9660415", date: "2026-07-30" },
    ],
  },
  {
    id: "2026-07-29-1",
    date: "2026-07-29",
    kind: "visit",
    district: "中壢區",
    place: "中壢區興國市場、美豐福德祠",
    title: "到中壢興國市場掃街，先到美豐福德祠參拜",
    summary: "先到美豐福德祠參拜祈福，再到興國市場掃街；他說做好交通配套，中壢的大型工程才能井然有序。",
    sources: [
      { outlet: "聯合報", title: "興國市場掃街 黃世杰：做好交通配套、才能讓中壢大型工程井然有序", url: "https://udn.com/news/story/124652/9658828", date: "2026-07-29" },
      { outlet: "自由時報", title: "與家人常逛興國市場 黃世杰：看市場轉型升級感到開心", url: "https://news.ltn.com.tw/news/politics/breakingnews/5521643", date: "2026-07-29" },
    ],
  },
  {
    id: "2026-07-26-1",
    date: "2026-07-26",
    kind: "event",
    district: "觀音區",
    place: "觀音區草漯保障宮",
    title: "出席張佩芸「心桃園政見說明會」",
    summary: "到觀音區草漯保障宮出席議員參選人張佩芸的政見說明會，談海線建設，主張串接大桃園山海城。",
    sources: [
      { outlet: "聯合報", title: "黃世杰海線政見：中央與地方資源推動建設 串接大桃園山海城", url: "https://udn.com/news/story/124652/9651836", date: "2026-07-26" },
    ],
  },
  {
    id: "2026-07-26-2",
    date: "2026-07-26",
    kind: "event",
    district: "桃園區",
    place: "桃園區",
    title: "出席余信憲「心桃園政見說明會」",
    summary: "下午出席市議員余信憲的政見說明會，提出擴大敬老愛心卡使用範圍、改革公車路網、補助兒童與長者健保費、完善托育等政見。",
    policies: ["senior-card-plus", "bus-network-reform", "nhi-premium-subsidy", "friendly-childcare"],
    sources: [
      { outlet: "聯合報", title: "3大咖難得同框 黃世杰、何志偉、王義川合體催票", url: "https://udn.com/news/story/124652/9651864", date: "2026-07-26" },
      { outlet: "聯合報", title: "桃園攻防…藍綠拚整隊 衝刺年底選戰", url: "https://udn.com/news/story/124652/9652343", date: "2026-07-27" },
    ],
  },
  {
    id: "2026-07-25-1",
    date: "2026-07-25",
    kind: "event",
    place: "明倫三聖宮",
    title: "出席李柏瑟「心桃園政見說明會」，支持成立「校園反霸凌聯盟」",
    summary: "出席議員參選人李柏瑟在明倫三聖宮舉辦的政見說明會，表示支持成立「校園反霸凌聯盟」，從法律支援等三大方向推動。",
    policies: ["anti-bullying"],
    sources: [
      { outlet: "自由時報", title: "力挺李柏瑟推動「校園反霸凌聯盟」 黃世杰：從法律支援等三大方向推動", url: "https://news.ltn.com.tw/news/politics/breakingnews/5517150", date: "2026-07-25" },
      { outlet: "聯合報", title: "處理校園霸凌案 黃世杰：協助對接律師資源", url: "https://udn.com/news/story/6885/9650574", date: "2026-07-25" },
    ],
  },
  {
    id: "2026-07-23-1",
    date: "2026-07-23",
    kind: "event",
    district: "中壢區",
    place: "中壢區大崙崇德宮",
    title: "出席張曉昀「心桃園政見說明會」",
    summary: "上午到中壢區大崙崇德宮出席市議員張曉昀的政見說明會，表示當選後會一起推動大崙休閒農業等政見。",
    sources: [
      { outlet: "聯合報", title: "黃世杰出席中壢大崙政見說明會談市政 盼加速地方建設", url: "https://udn.com/news/story/124652/9646537", date: "2026-07-23" },
    ],
  },
  {
    id: "2026-07-22-1",
    date: "2026-07-22",
    kind: "visit",
    district: "蘆竹區",
    place: "蘆竹區南崁市場",
    title: "到南崁市場掃街拜票",
    summary: "呼籲改善南崁市場周邊的交通和停車空間，並做好捷運綠線通車後與南崁市區的接駁規劃。",
    sources: [
      { outlet: "自由時報", title: "黃世杰赴南崁市場拜票 籲改善交通與停車問題", url: "https://news.ltn.com.tw/news/life/breakingnews/5513534", date: "2026-07-22" },
    ],
  },
  {
    id: "2026-07-21-1",
    date: "2026-07-21",
    kind: "visit",
    district: "龍潭區",
    place: "龍潭市場、龍元宮",
    title: "到龍潭市場掃街拜票，再到龍元宮參拜",
    summary: "和市議員參選人張贊聞到龍潭市場掃街拜票，與攤商、市民近距離互動，聽第一線民意。",
    sources: [
      { outlet: "聯合報", title: "黃世杰桃園龍潭市場客家重地拜票聽民意 允強化觀光、科技、文化產業", url: "https://udn.com/news/story/124652/9641819", date: "2026-07-21" },
    ],
  },
  {
    id: "2026-07-18-1",
    date: "2026-07-18",
    kind: "event",
    district: "平鎮區",
    place: "平鎮區",
    title: "啟動 13 區政策座談，首場在平鎮區",
    summary: "啟動「心桃園 動起來」13 行政區政策座談，首場平鎮區座談由市議員王珮毓邀集地方人士參與。",
    sources: [
      { outlet: "中央社", title: "黃世杰啟動13區政策座談　首站平鎮大園蒐集民意", url: "https://www.cna.com.tw/news/aloc/202607180185.aspx", date: "2026-07-18" },
      { outlet: "ETtoday", title: "黃世杰啟動「心桃園、動起來」13區政策座談　打造市政藍圖", url: "https://www.ettoday.net/news/20260719/3203657.htm", date: "2026-07-19" },
    ],
  },
  {
    id: "2026-07-18-2",
    date: "2026-07-18",
    kind: "event",
    district: "大園區",
    place: "大園區",
    title: "13 區政策座談首日下午到大園區",
    summary: "政策座談首日下午到大園區，參加市議員游吾和舉辦的地方政策座談。",
    sources: [
      { outlet: "中央社", title: "黃世杰啟動13區政策座談　首站平鎮大園蒐集民意", url: "https://www.cna.com.tw/news/aloc/202607180185.aspx", date: "2026-07-18" },
    ],
  },
  {
    id: "2026-07-16-1",
    date: "2026-07-16",
    kind: "visit",
    district: "大溪區",
    place: "大溪市場",
    title: "到大溪市場拜票",
    summary: "早上由市議員陳治文等人陪同到大溪市場拜票，並說普濟堂關聖帝君誕辰慶典是大溪人的第二個過年。",
    sources: [
      { outlet: "自由時報", title: "民進黨黃世杰：關聖帝君誕辰是大溪人第二個過年 也是觀光產業重要時刻", url: "https://news.ltn.com.tw/news/politics/breakingnews/5506906", date: "2026-07-16" },
    ],
  },
  {
    id: "2026-07-14-1",
    date: "2026-07-14",
    kind: "visit",
    district: "中壢區",
    place: "中壢青果商圈及批發市場",
    title: "清晨到中壢青果商圈及批發市場，啟動掃街行動",
    summary: "清晨到中壢青果商圈及批發市場掃街，象徵選戰進入新階段，並提出健保費補助和敬老卡升級政見。",
    policies: ["nhi-premium-subsidy", "senior-card-plus"],
    sources: [
      { outlet: "自由時報", title: "黃世杰啟動桃園掃街行動 提出健保費補助、敬老卡升級政見", url: "https://news.ltn.com.tw/news/Taoyuan/breakingnews/5504412", date: "2026-07-14" },
    ],
  },
  {
    id: "2026-07-05-1",
    date: "2026-07-05",
    kind: "event",
    district: "八德區",
    place: "八德區桃漾館",
    title: "出席許家睿台南同鄉會暨旅桃之友後援會成立大會",
    summary: "下午到八德區出席市議員許家睿的後援會成立大會並授旗，表示會加速推動八德的捷運和大眾運輸路網。",
    sources: [
      { outlet: "中央社", title: "黃世杰提育兒與交通政見 籲支持綠營市長議員人選", url: "https://udn.com/news/story/124652/9608337", date: "2026-07-05" },
      { outlet: "自由時報", title: "黃世杰挺許家睿連任 批張善政施政、強調年輕世代傾聽市民聲音", url: "https://news.ltn.com.tw/news/Taoyuan/breakingnews/5494723", date: "2026-07-05" },
    ],
  },
  {
    id: "2026-07-05-2",
    date: "2026-07-05",
    kind: "event",
    district: "蘆竹區",
    place: "蘆竹區羊稠步道",
    title: "出席羊稠步道甲蟲季 10 週年活動",
    summary: "上午出席蘆竹區「2026 台灣百大行腳趣－羊稠步道甲蟲季」活動，提出 0 至 12 歲兒童免健保費、強化托育等主張。",
    policies: ["nhi-premium-subsidy", "friendly-childcare"],
    sources: [
      { outlet: "中央社", title: "黃世杰提育兒與交通政見 籲支持綠營市長議員人選", url: "https://udn.com/news/story/124652/9608337", date: "2026-07-05" },
    ],
  },
  {
    id: "2026-07-01-1",
    date: "2026-07-01",
    kind: "event",
    district: "大園區",
    place: "竹圍漁港",
    title: "出席竹圍漁港漁民節慶祝活動",
    summary: "出席桃園區漁會在竹圍漁港舉辦的漁民節慶祝活動，提到希望明年啟用新魚市、帶動竹圍漁港轉型。",
    sources: [
      { outlet: "聯合報", title: "桃園區捕魚達人今獲模範漁民 張善政黃世杰為竹圍漁港建設隔空交火", url: "https://udn.com/news/story/124652/9600050", date: "2026-07-01" },
    ],
  },
  {
    id: "2026-06-30-1",
    date: "2026-06-30",
    kind: "event",
    district: "新屋區",
    place: "新屋",
    title: "回故鄉新屋出席漁民節表揚慶祝大會",
    summary: "回到故鄉新屋，出席中壢區漁會的漁民節活動，到場致詞並和漁民握手致意。",
    sources: [
      { outlet: "自由時報", title: "桃園市長選戰加溫！ 黃世杰、張善政出席漁民節拚政見", url: "https://news.ltn.com.tw/news/politics/breakingnews/5488662", date: "2026-06-30" },
      { outlet: "聯合報", title: "中壢區漁會漁民節慶祝大會 張善政、黃世杰端漁港觀光建設牛肉", url: "https://udn.com/news/story/124652/9597460", date: "2026-06-30" },
    ],
  },
  {
    id: "2026-06-12-1",
    date: "2026-06-12",
    kind: "event",
    district: "中壢區",
    place: "中壢區大河壩小書店",
    title: "出席熬民主系列講座中壢場",
    summary: "在民進黨青年部的熬民主講座談產業、交通、運動娛樂等議題，並提出推動市營公車。",
    policies: ["bus-network-reform"],
    sources: [{ outlet: "ETtoday", title: "桃園交通改善迫在眉睫　黃世杰提推動市營公車政見", url: "https://www.ettoday.net/news/20260613/3182563.htm", date: "2026-06-13" }],
  },
  {
    id: "2026-05-30-1",
    date: "2026-05-30",
    kind: "event",
    district: "中壢區",
    place: "中壢區大舊社市民活動中心",
    title: "出席「粽情新住民、美味好滋味」新住民家鄉粽活動",
    summary: "端午節前，民進黨桃園市黨部在中壢區大舊社市民活動中心舉辦新住民家鄉粽 PK 賽，他在活動中倡議新住民福利政策。",
    policies: ["new-immigrants"],
    sources: [
      { outlet: "ETtoday", title: "迎端午！桃園新住民家鄉粽PK賽　黃世杰倡新住民福利政策", url: "https://www.ettoday.net/news/20260530/3174952.htm", date: "2026-05-30" },
    ],
  },
];

for (const t of trail) {
  for (const slug of t.policies ?? []) if (!policies.some((p) => p.slug === slug)) throw new Error(`杰伴出發 ${t.id} 的政見 slug 不存在：${slug}`);
}
