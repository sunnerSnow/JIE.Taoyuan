import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/site/page-head";
import { type TrailItem, TrailExplorer } from "@/components/trail/trail-explorer";
import { type ScheduleCardDay, TrailSchedule } from "@/components/trail/trail-schedule";
import { type SweepItem, TrailSweeps } from "@/components/trail/trail-sweeps";
import { formatDay, policies, shortTitle } from "@/data/policies";
import { routeMaps } from "@/data/route-maps";
import { finishText, placeText, routeSlug, routeText, schedule, scheduleDate, scheduleNote, timeText } from "@/data/schedule";
import { type District, districts, trail, trailKindLabel } from "@/data/trail";
import { pageMetadata } from "@/lib/metadata";
import { routeListCardSize, routeMapCardSize, scheduleCardSize } from "@/lib/schedule-layout";
import { candidateFull } from "@/lib/seo";
import { site } from "@/lib/site";

// 杰伴出發（JIE GO!）：最上面是官方帳號公告的行程預告（data/schedule.ts，整理規則見 /line-schedule），
// 接著是車隊掃街專區（行程預告裡的掃街場次＋路線圖＋行程紀錄），
// 下面是已經發生的行程，畫在桃園 13 區地圖上（去過的區放企鵝腳丫；data/trail.ts，整理規則見 /sync-official）。

export const metadata: Metadata = pageMetadata({
  title: "杰伴出發：行程地圖與紀錄",
  description: `${candidateFull}的行程預告，以及走訪過的地方與參加過的活動：畫在桃園 13 區地圖上並依日期整理，每一筆都附候選人官方貼文或媒體報導。`,
  path: "/trail",
});

/** 只把清單與地圖用得到的欄位傳給瀏覽器 */
const items: TrailItem[] = trail.map((t) => ({
  ...t,
  day: formatDay(t.date),
  kindLabel: trailKindLabel[t.kind],
  policies: (t.policies ?? []).map((slug) => ({ slug, title: shortTitle(policies.find((p) => p.slug === slug)!.title) })),
}));

/** 行程預告：一天一張圖卡，網址、檔名與替代文字先算好 */
const scheduleDays: ScheduleCardDay[] = schedule.map((d) => ({
  id: d.date,
  date: d.date,
  day: formatDay(d.date),
  items: d.items.map((it) => {
    const map = routeMaps[`${d.date} ${it.time}`];
    if (!map) return it;
    const slug = routeSlug(it.time);
    return {
      ...it,
      routeCards: [
        {
          id: `${d.date}-${slug}`,
          label: "路線圖",
          image: `/trail/schedule/${d.date}/route/${slug}`,
          fileName: `${site.candidate.name}車掃路線圖-${scheduleDate(d.date).day}-${slug}`,
          alt: `${formatDay(d.date)} ${timeText(it)} ${it.title}路線圖，起終點與號碼順序見圖`,
          ...routeMapCardSize(it, map),
        },
        {
          id: `${d.date}-${slug}-list`,
          label: "路線清單",
          image: `/trail/schedule/${d.date}/route/${slug}/list`,
          fileName: `${site.candidate.name}車掃路線清單-${scheduleDate(d.date).day}-${slug}`,
          alt: `${formatDay(d.date)} ${timeText(it)} ${it.title}路線清單：${routeText(it)}`,
          ...routeListCardSize(it, map),
        },
      ],
    };
  }),
  sources: d.sources,
  image: `/trail/schedule/${d.date}`,
  fileName: `${site.candidate.name}行程預告-${scheduleDate(d.date).day}`,
  alt: `${formatDay(d.date)}行程預告圖卡：${d.items.map((it) => [`${timeText(it)} ${it.title}`, placeText(it), finishText(it), routeText(it)].filter(Boolean).join("，")).join("；")}`,
  ...scheduleCardSize(d),
}));
const lineUrl = site.candidate.socials.find((s) => s.key === "line")!.url;

/**
 * 活動名稱看得出的行政區：「楊梅區車隊掃街」「龜山市場掃街」；「南崁市場掃街」看不出來。
 * 名稱有兩區時（「新屋區、觀音區車隊掃街」）取先寫的那區。
 */
const sweepDistrict = (title: string) => {
  const at = (d: District) => (title.includes(d) ? title.indexOf(d) : title.startsWith(d.slice(0, -1)) ? 0 : -1);
  const found = districts.filter((d) => at(d) >= 0).sort((a, b) => at(a) - at(b));
  return found[0] ?? null;
};

/**
 * 車隊掃街專區：行程預告裡活動名稱有「掃街」的場次。
 * 行程紀錄（trail.ts）裡同一天、同一區的車掃依時間先後對上，對上的附「行程紀錄」連結。
 */
const sweeps: SweepItem[] = schedule.flatMap((d) => {
  const items = d.items.filter((it) => it.title.includes("掃街")).sort((a, b) => a.time.localeCompare(b.time));
  return items.map((it) => {
    const district = sweepDistrict(it.title);
    const sameDay = items.filter((x) => sweepDistrict(x.title) === district);
    const records = trail.filter((t) => t.date === d.date && t.title.includes("掃街") && t.district === district).sort((a, b) => a.id.localeCompare(b.id));
    const record = records.length === sameDay.length ? records[sameDay.indexOf(it)]?.id : records.length === 1 && sameDay.length === 1 ? records[0].id : undefined;
    const map = routeMaps[`${d.date} ${it.time}`];
    const slug = routeSlug(it.time);
    return {
      key: `${d.date}-${slug}`,
      date: d.date,
      day: formatDay(d.date),
      short: `${Number(d.date.slice(5, 7))}/${Number(d.date.slice(8))}`,
      time: it.time,
      end: it.end,
      title: it.title,
      district,
      start: placeText(it) || undefined,
      finish: it.finish,
      map: map && {
        image: `/trail/schedule/${d.date}/route/${slug}`,
        list: `/trail/schedule/${d.date}/route/${slug}/list`,
        ...routeMapCardSize(it, map),
        alt: `${formatDay(d.date)} ${timeText(it)} ${it.title}路線圖`,
      },
      record,
    };
  });
});

export default function TrailPage() {
  return (
    <>
      <PageHead
        title="杰伴出發"
        eyebrow="JIE GO!"
        lead={
          <>
            <strong className="block text-[19px] font-black tracking-[0.06em] text-ink">下一站，和世杰一起！</strong>
            <span className="mt-2 block">先看接下來的行程預告；走訪過的地方與參加過的活動畫在桃園 13 區地圖上，有企鵝腳丫的區就是去過的地方。每一筆都附原始貼文或報導。</span>
          </>
        }
      >
        {/* 插畫「小企鵝開吉普車出發！」（使用者提供，tools/wish-stickers/cutout.py 去背）：寬螢幕放在標題右邊的空位，窄螢幕接在導言下面 */}
        <Image
          src="/trail/jeep-go.png"
          alt=""
          width={720}
          height={806}
          loading="eager"
          sizes="(min-width: 1024px) 300px, 220px"
          className="pointer-events-none ml-auto mt-6 block w-52 sm:w-60 lg:absolute lg:bottom-2 lg:right-6 lg:mt-0 lg:w-[300px]"
        />
      </PageHead>
      <div className="mx-auto max-w-[1080px] px-4 py-12 sm:px-6 sm:py-16">
        <TrailSchedule days={scheduleDays} note={scheduleNote} lineUrl={lineUrl} />
        <TrailSweeps sweeps={sweeps} districts={districts} />
        <p className="mt-12 rounded-2xl border-2 border-dashed border-teal-deep/40 px-5 py-4 text-[14.5px] font-bold leading-relaxed text-ink-soft">
          下面的地圖與行程紀錄整理自候選人官方帳號與主流媒體報導中、已經發生的行程，不代表全部行程。地點後面的區名是本站依地點歸類。
        </p>
        <TrailExplorer items={items} districts={districts} />
        <p className="mt-14 text-[12.5px] leading-relaxed text-ink-soft">地圖行政區界：內政部國土測繪中心鄉鎮市區界線（政府資料開放授權條款），經 taiwan-atlas 轉換、本站簡化。</p>
      </div>
    </>
  );
}
