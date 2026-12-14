import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { ArrowRight, Play, RotateCcw } from "lucide-react";
import { SectionHeader } from "@/components/SectionEyebrow";
import { useBookingModal } from "@/hooks/use-booking-modal";

// Two product walkthroughs on the home page. The files live in client/public/videos/.
// Nothing is downloaded until the visitor presses play (preload="none"); the posters are
// stills from the videos. Chapter times were read from the videos themselves.

type VideoId = "reputation" | "agents";

interface Chapter {
  at: number;
  title: string;
  text: string;
}

interface VideoDef {
  id: VideoId;
  src: string;
  poster: string;
  duration: string;
  tab: string;
  description: string;
  note: string;
  endTitle: string;
  secondary: { label: string; href: string };
  chapters: Chapter[];
}

const VIDEOS: VideoDef[] = [
  {
    id: "reputation",
    src: "/videos/webimot-reputation.mp4",
    poster: "/videos/webimot-reputation-poster-960.webp",
    duration: "0:48",
    tab: "Review management",
    description:
      "Every review in one inbox, replies drafted by AI that you approve, a case for every problem, and review requests sent the same way to every customer.",
    note: "Product screens show a demo with sample data.",
    endTitle: "Your reputation, on autopilot.",
    secondary: { label: "About review management", href: "/services/reputation-management" },
    chapters: [
      { at: 4.0, title: "Inbox", text: "Every review in one queue, sorted by urgency" },
      { at: 12.5, title: "Reply", text: "AI drafts the reply in your tone, you approve" },
      { at: 17.9, title: "Case", text: "An owner and a due date until it is fixed" },
      { at: 23.9, title: "Invite", text: "Every eligible customer is asked the same way" },
      { at: 32.5, title: "Fix", text: "A weekly briefing on what to fix" },
    ],
  },
  {
    id: "agents",
    src: "/videos/webimot-ai-agents.mp4",
    poster: "/videos/webimot-ai-agents-poster-960.webp",
    duration: "0:43",
    tab: "AI agents for daily work",
    description:
      "An AI agent handles invoices, payment reminders, onboarding and overdue tasks inside the tools you already use, and leaves judgment calls to your team.",
    note: "Screens show an illustrative example.",
    endTitle: "AI automation systems that run your daily work.",
    secondary: { label: "See all services", href: "/systems" },
    chapters: [
      { at: 4.0, title: "Invoice", text: "Reads the invoice and enters the data" },
      { at: 10.4, title: "Reminder", text: "Sends the payment reminder and plans the follow-up" },
      { at: 15.0, title: "Onboarding", text: "Runs the checklist for a new hire" },
      { at: 20.4, title: "Overdue", text: "Tells the right manager when a task is late" },
      { at: 24.3, title: "Approval", text: "Judgment calls wait for your team" },
    ],
  },
];

function clock(seconds: number) {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function HomeVideosSection() {
  const { t, i18n } = useTranslation();
  const { openModal } = useBookingModal();
  const [current, setCurrent] = useState<VideoId>("reputation");
  const [time, setTime] = useState(0);
  const [ended, setEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playOnLoad = useRef(false);

  const index = VIDEOS.findIndex((v) => v.id === current);
  const video = VIDEOS[index];
  const k = `homeVideos.videos.${video.id}`;
  const chapters = video.chapters.map((c, i) => ({
    ...c,
    title: t(`${k}.chapters.${i}.title`, c.title),
    text: t(`${k}.chapters.${i}.text`, c.text),
  }));
  const activeChapter = chapters.reduce((found, c, i) => (time >= c.at ? i : found), -1);

  // A newly chosen video starts playing only when the visitor picked it.
  useEffect(() => {
    setTime(0);
    setEnded(false);
    const el = videoRef.current;
    if (el && playOnLoad.current) {
      playOnLoad.current = false;
      el.play().catch(() => {});
    }
  }, [current]);

  const choose = (id: VideoId) => {
    if (id === current) return;
    playOnLoad.current = true;
    setCurrent(id);
  };

  const jump = (at: number) => {
    const el = videoRef.current;
    if (!el) return;
    setEnded(false);
    el.currentTime = at;
    el.play().catch(() => {});
  };

  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const forward = (e.key === "ArrowRight") !== (document.documentElement.dir === "rtl");
    const next = VIDEOS[(index + (forward ? 1 : VIDEOS.length - 1)) % VIDEOS.length];
    choose(next.id);
    document.getElementById(`home-video-tab-${next.id}`)?.focus();
  };

  return (
    <section className="relative bg-slate-950 py-14 md:py-20" aria-labelledby="home-videos-title">
      <div className="absolute inset-0 neural-grid pointer-events-none" aria-hidden="true" />
      <div className="container relative mx-auto px-6">
        <SectionHeader
          id="home-videos-title"
          tone="dark"
          eyebrow={t("homeVideos.eyebrow", "See it work")}
          title={t("homeVideos.title", "What Webimot builds, in under a minute")}
          lead={t("homeVideos.lead", "Two short walkthroughs. Pick one, then click a step to jump straight to it.")}
        />

        <div
          role="tablist"
          aria-label={t("homeVideos.tablistAria", "Product videos")}
          className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-white/5 p-1.5 sm:flex sm:w-fit sm:max-w-full sm:rounded-full"
        >
          {VIDEOS.map((v) => {
            const selected = v.id === current;
            return (
              <button
                key={v.id}
                id={`home-video-tab-${v.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="home-video-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => choose(v.id)}
                onKeyDown={onTabKey}
                className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-2 text-center text-sm font-semibold leading-snug transition-colors sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary md:text-base ${
                  selected ? "bg-white text-slate-900" : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {t(`homeVideos.videos.${v.id}.tab`, v.tab)}
                <span dir="ltr" className={`text-xs font-medium tabular-nums ${selected ? "text-slate-500" : "text-white/45"}`}>
                  {v.duration}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="home-video-panel"
          role="tabpanel"
          aria-labelledby={`home-video-tab-${video.id}`}
          className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-6"
        >
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/40">
              <video
                key={video.id}
                ref={videoRef}
                className="block aspect-video w-full bg-black"
                src={video.src}
                poster={video.poster}
                controls
                playsInline
                preload="none"
                aria-label={t(`homeVideos.videos.${video.id}.tab`, video.tab)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onPlay={() => setEnded(false)}
                onEnded={() => setEnded(true)}
              />
              {ended && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-950 p-6 text-center">
                  <p className="max-w-lg text-xl font-bold text-white md:text-3xl">
                    {t(`${k}.endTitle`, video.endTitle)}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => openModal()}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      {t("home.heroCta1")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <Link
                      href={video.secondary.href}
                      className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      {t(`${k}.secondary`, video.secondary.label)}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => jump(0)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-white/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t("homeVideos.replay", "Watch again")}
                  </button>
                </div>
              )}
            </div>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/75">
              {t(`${k}.description`, video.description)}
            </p>
            <p className="mt-2 text-sm text-white/50">
              {t(`${k}.note`, video.note)}
              {i18n.language !== "en" && <> {t("homeVideos.englishNote", "")}</>}
            </p>
          </div>

          <ol
            aria-label={t("homeVideos.chaptersAria", "Steps in this video")}
            className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:content-start"
          >
            {chapters.map((c, i) => {
              const active = i === activeChapter;
              const end = i < chapters.length - 1 ? chapters[i + 1].at : c.at + 4;
              const progress = active ? Math.min(1, Math.max(0, (time - c.at) / (end - c.at))) : 0;
              return (
                <li key={c.at}>
                  <button
                    type="button"
                    onClick={() => jump(c.at)}
                    aria-current={active ? "step" : undefined}
                    className={`relative flex min-h-11 w-full items-start gap-3 overflow-hidden rounded-xl border px-4 py-3 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                      active ? "border-secondary/60 bg-white/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        active ? "bg-secondary text-slate-950" : "bg-white/10 text-white/70"
                      }`}
                      aria-hidden="true"
                    >
                      {active ? <Play className="h-3 w-3 fill-current" /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="min-w-0 break-words font-semibold text-white">{c.title}</span>
                        <span dir="ltr" className="hidden text-xs tabular-nums text-white/45 sm:inline">{clock(c.at)}</span>
                      </span>
                      <span className="mt-0.5 hidden text-sm leading-snug text-white/60 sm:block">{c.text}</span>
                    </span>
                    <span
                      className="absolute bottom-0 start-0 h-0.5 bg-secondary"
                      style={{ width: `${progress * 100}%` }}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
