// 杰伴情報站的更新紀錄：本站實際做過的內容更新，新的在前。
// 日期是本站更新的日期，不是政見的發布日期（政見的發布日期在各政見頁）。
// 只記錄真的發生過的變更；改了政見、來源或過去的貢獻，就在最前面加一筆。

export type ChangeType = "added" | "corrected" | "source" | "reverified";

export type ChangeEntry = {
  /** 網址錨點（/updates#id） */
  id: string;
  date: string;
  type: ChangeType;
  title: string;
  summary: string;
  /** 相關政見的 slug，頁面會連到政見頁；slug 打錯時 build 會失敗 */
  policies?: string[];
  /** 其他相關頁面 */
  links?: { href: string; label: string }[];
};

export const changeTypeInfo: Record<ChangeType, { label: string; desc: string }> = {
  added: { label: "新增", desc: "收錄新的政見、事蹟或關聯。" },
  corrected: { label: "修正", desc: "更正或移除不正確、不恰當的內容。" },
  source: { label: "來源更新", desc: "換上更直接的來源，或補上佐證來源。" },
  reverified: { label: "重新確認", desc: "重新核對原始來源，內容沒有變動。" },
};

export const changelog: ChangeEntry[] = [
  {
    id: "2026-12-10-no-reservoir-pond-solar",
    date: "2026-12-10",
    type: "added",
    title: "新增政見「水庫、埤塘光電：生態優先，絕不推動」",
    summary:
      "收錄候選人 11 月 18 日、25 日在 Threads 的說法：不允許任何水庫裝設光電板、保護桃園人飲水的安全，秉持生態優先原則，絕不推動埤塘光電。11 月 20 日的政見總整理沒有列這一項。宜居環境島的埤塘裡多了一座有白鷺鷥的生態小島。",
    policies: ["no-reservoir-pond-solar"],
  },
  {
    id: "2026-11-23-tourism",
    date: "2026-11-23",
    type: "added",
    title: "新增政見「觀光四個方向」",
    summary:
      "對照候選人 11 月 20 日的政見總整理時，發現本站還沒收錄這一項。收錄候選人 10 月 10 日在 Threads 提出的觀光四個方向：桃園觀光品牌重塑、北橫觀光專責治理、步道漁港單車道全面升級、國門首站加深體驗；具體做法依貼文附的 4 張圖卡整理，包括設立北橫風景區營運辦公室、更新竹圍及永安漁港、規劃 8、24、72 小時旅遊行程等。未來發展島多了一間旅遊服務中心。",
    policies: ["tourism-four"],
  },
  {
    id: "2026-11-23-a7",
    date: "2026-11-23",
    type: "added",
    title: "新增政見「A7 重劃區：人口成長，公共建設要跟上」",
    summary:
      "對照候選人 11 月 20 日的政見總整理時，發現本站還沒收錄這一項。收錄候選人 9 月 21 日在 Threads 提出的 A7 重劃區主張：加速公園建設、推動滯洪池活化，補足社區、運動及社福設施，解決產專區住宅污水接管問題，改善公車班次站點、完善捷運接駁，打通長慶一街，加速大崙高中設校。宜居環境島多了一棟重劃區新大樓。",
    policies: ["a7-public-works"],
  },
  {
    id: "2026-11-23-official-posts",
    date: "2026-11-23",
    type: "source",
    title: "15 項政見補上候選人原始貼文",
    summary:
      "候選人 11 月 20 日在 Threads 列出每項政見的原始貼文連結，本站逐一對照，把還沒列出的貼文補成官方佐證：公車（7/22 市營公車治理新架構）、科技執法合理化（7/24）、育兒（7/20 首次提出的版本）、十分鐘遊戲圈（8/24）、教育（9/28，以及 6/24 談營養午餐）、敬老愛心卡（6/26）、垃圾費隨袋徵收（7/26）、毛孩友善（10/1）、農民降溫設備（8/5）、產業好發展（8/13 台積電五大方針、9/26）、青年（9/18）、運動城市（9/9）、客家（10/8）、馬祖交流（10/29）。健保費補助改以候選人 7 月 15 日的貼文為主要來源，年齡範圍照貼文寫 0–12 歲。內容和本頁版本不同的，寫在各政見頁的補充說明。",
    policies: [
      "bus-network-reform",
      "fair-traffic-enforcement",
      "friendly-childcare",
      "ten-minute-playgrounds",
      "education-five",
      "senior-card-plus",
      "garbage-fee-consensus",
      "pet-friendly",
      "farmer-heat-relief",
      "industry-four",
      "youth-five",
      "sports-city",
      "hakka-language",
      "matsu-exchange",
      "nhi-premium-subsidy",
    ],
  },
  {
    id: "2026-11-19-healthcare",
    date: "2026-11-19",
    type: "source",
    title: "醫療政見補上重啟清大醫院 BOT 計畫",
    summary:
      "候選人 11 月 17 日在 Threads 寫到要打造兒童、高齡、急重症及癌症等特色醫療院所、推動醫護安居專案、重啟清大醫院BOT計畫（由市府主動整合學校、中央、民間醫療團隊），並積極布局桃園的第二座醫學中心。列為官方佐證，政見說明補上重啟清大醫院 BOT 計畫，貼文原句寫在補充說明；貼文沒有寫時程與經費。",
    policies: ["better-healthcare"],
  },
  {
    id: "2026-11-10-agriculture",
    date: "2026-11-10",
    type: "added",
    title: "新增政見「農業三箭」",
    summary:
      "候選人 11 月 9 日在 Threads 正式提出「農業三箭」：國際級冷鏈建置、智慧科技助生產、桃園品牌拓市場。三箭的具體做法依貼文附的 4 張圖卡整理，包括加速果菜批發市場與肉品市場遷建、提升新式技術農機補助比例、擴大培育在地精緻農業等。",
    policies: ["agriculture-three-arrows"],
  },
  {
    id: "2026-11-10-jie-wish",
    date: "2026-11-10",
    type: "added",
    title: "新增「杰個願望 JIE WISH」留言專區",
    summary:
      "可以給世杰一句加油、對桃園許下心願、說出生活裡的問題，或提出讓生活更好的點子，還能貼一張小企鵝貼圖，大家的願望一張張疊在願望牆上。送出時系統會自動檢查，符合留言規範的直接貼上願望牆；攻擊、謾罵、負評、廣告和個人資料不會公開，已公開的留言可以檢舉。由杰伴桃園志工團隊整理與回覆，不是候選人或競選團隊的官方管道。",
    links: [{ href: "/wish", label: "杰個願望" }],
  },
  {
    id: "2026-11-04-new-immigrants",
    date: "2026-11-04",
    type: "source",
    title: "新住民政見更新為 11 月 3 日發表的四大政見",
    summary:
      "候選人 11 月 3 日在民進黨桃竹苗新住民政見記者會發表新住民 4 大政見，並在 Threads 附上 4 張圖卡：協助新住民在地就業安心創業、建構多語環境打造無障礙生活圈、跨局處一站整合專責法律守護、文化平權參與式治理。主要來源改為候選人貼文，做法依圖卡整理；5 月首次提出時的四大面向寫在頁面的補充說明。",
    policies: ["new-immigrants"],
  },
  {
    id: "2026-11-03-housing",
    date: "2026-11-03",
    type: "added",
    title: "新增政見「四大居住政策方向」",
    summary:
      "收錄候選人 11 月 2 日在 Threads 提出的四大居住政策方向：推動「桃園安居租金加碼補貼」方案、4 年釋出至少 2000 戶婚育宅、8 年兩萬戶社宅完工入住、擴大長者友善租屋。具體做法依貼文附的 4 張圖卡整理。宜居環境島多了一棟社會住宅。",
    policies: ["housing-policy"],
  },
  {
    id: "2026-11-02-record-748",
    date: "2026-11-02",
    type: "added",
    title: "過去的貢獻新增「排審《釋字第 748 號解釋施行法》第 20 條修正」",
    summary:
      "依立法院司法及法制委員會會議概況表，2022 年 5 月 12 日由黃世杰以召集委員身分主持，併案審查第 20 條修正草案；2023 年 5 月 16 日三讀通過，開放同志家庭收養子女。附媒體報導與候選人 10 月 31 日的貼文。",
    links: [{ href: "/record#same-sex-adoption", label: "過去的貢獻" }],
  },
  {
    id: "2026-11-02-industry-threads",
    date: "2026-11-02",
    type: "source",
    title: "產業好發展補上候選人 Threads 貼文",
    summary:
      "候選人 10 月 30 日在大園的貼文提到要兌現航空城發展「三低一高」產業的承諾、積極吸引 AI 相關產業進駐，列為官方佐證並加註；貼文沒有說明「三低一高」指哪些條件。主要來源維持媒體報導。",
    policies: ["industry-four"],
  },
  {
    id: "2026-10-30-trail",
    date: "2026-10-30",
    type: "added",
    title: "新增「杰伴出發」行程地圖與紀錄",
    summary:
      "整理候選人已經發生的行程：走訪、活動與上節目，畫在桃園 13 區地圖上（去過的區放企鵝腳丫），並依日期排列。第一批收錄 2026 年 5 月 30 日到 10 月 30 日共 56 筆，13 區都有記錄；10 月 28 日以後依候選人官方貼文，更早的依主流媒體報導，每一筆都附來源。",
    links: [{ href: "/trail", label: "杰伴出發" }],
  },
  {
    id: "2026-10-29-matsu",
    date: "2026-10-29",
    type: "added",
    title: "新增政見「馬祖交流四大主張」",
    summary:
      "收錄候選人 10 月 28 日提出的「心桃園新故鄉」4 大主張：提升馬祖交流小組層級、成立桃園市駐馬祖聯絡處、推動閩東語言文化教育、舉辦桃園－馬祖雙城藝術季。具體做法依媒體報導整理，並附候選人 Threads 貼文。未來發展島多了一座藝術季小舞台。",
    policies: ["matsu-exchange"],
  },
  {
    id: "2026-10-29-traffic-threads",
    date: "2026-10-29",
    type: "source",
    title: "科技執法合理化補上候選人 Threads 貼文",
    summary:
      "候選人 10 月 28 日到龍岡地下道會勘後發文，重申「設置標準公開透明」「宣導勸導完整到位」兩組做法。貼文沒有列出具體細節，主要來源維持媒體報導，貼文列為官方佐證。",
    policies: ["fair-traffic-enforcement"],
  },
  {
    id: "2026-10-28-shorts-check",
    date: "2026-10-28",
    type: "reverified",
    title: "核對 4 項政見的候選人短影音",
    summary:
      "逐一核對候選人 YouTube 短影音的說明欄。說明欄只有簡短介紹，沒有列出政見的具體條目，所以這 4 項的主要來源維持媒體報導，短影音繼續列為官方佐證。",
    policies: ["ten-minute-playgrounds", "industry-four", "youth-five", "sports-city"],
  },
  {
    id: "2026-10-27-record-more",
    date: "2026-10-27",
    type: "added",
    title: "過去的貢獻新增 5 項",
    summary:
      "新增 18 歲成年施行條文、主持數位發展部組織法初審、主持犯保法修法審查、領銜提出的司法法案、說明依托咪酯升級二級毒品，每一項都附立法院議案資料或媒體出處。",
    links: [{ href: "/record", label: "過去的貢獻" }],
  },
  {
    id: "2026-10-27-remove-status-faq",
    date: "2026-10-27",
    type: "corrected",
    title: "移除各政見頁共用的執行狀態問答",
    summary: "刪除 23 項政見頁都一樣的「這些主張已經開始執行了嗎？」問答。政見目前的階段改在「政見追蹤」頁統一說明。",
    links: [{ href: "/progress", label: "政見追蹤" }],
  },
  {
    id: "2026-10-27-record",
    date: "2026-10-27",
    type: "added",
    title: "新增「過去的貢獻」6 項事蹟",
    summary: "整理參選前在市府、立法院與法務部三個時期的 6 項事蹟。每一句引文都標明是官方紀錄、媒體報導、候選人自述或競選方說法，並附原始連結與日期。",
    links: [{ href: "/record", label: "過去的貢獻" }],
  },
  {
    id: "2026-10-27-farmer-heat-relief",
    date: "2026-10-27",
    type: "added",
    title: "新增政見「農民降溫設備補助」",
    summary: "收錄第 23 項政見，以候選人 YouTube 短影音為主要來源，附聯合報報導。",
    policies: ["farmer-heat-relief"],
  },
  {
    id: "2026-10-27-relations",
    date: "2026-10-27",
    type: "added",
    title: "新增 15 條政策關聯",
    summary: "標示政見之間的關聯，分成「來源明確指出」「生活情境」「本站整理」三種，本站整理的關聯不代表候選人的說法。",
    links: [{ href: "/explore", label: "在政策島上看關聯" }],
  },
  {
    id: "2026-10-27-youtube-sources",
    date: "2026-10-27",
    type: "source",
    title: "加入候選人 YouTube 官方短影音作為來源",
    summary:
      "「敬老愛心卡升級」改以官方短影音為主要來源（說明欄完整列出三項主張），媒體報導改列佐證；另外 5 項政見補上相關的官方短影音作為佐證。",
    policies: ["senior-card-plus", "sports-city", "youth-five", "industry-four", "ten-minute-playgrounds", "bus-network-reform"],
  },
  {
    id: "2026-10-27-first-22",
    date: "2026-10-27",
    type: "added",
    title: "首批收錄 22 項政見",
    summary: "依候選人公開貼文與媒體報導整理，分布在五座政策島。",
    links: [{ href: "/policies", label: "政策總覽" }],
  },
];

/** 最近一次更新的日期 */
export const lastChangeDate = changelog[0]?.date;
