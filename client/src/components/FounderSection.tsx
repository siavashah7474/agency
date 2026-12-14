import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { HomeFounderOrbitLayer } from "@/components/three/PageScenes";

// Home page "About the founder" block: photo, a short bio, a link to his full profile on /sia-ahmadi
// and the "Meet Sia" video (client/public/videos/; nothing downloads until play is pressed).
export default function FounderSection() {
  const { t, i18n } = useTranslation();
  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="founder-heading">
      <div className="container mx-auto max-w-4xl px-6">
        <div className="surface-card p-6 md:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[240px_1fr] md:gap-10">
          <div className="relative mx-auto w-full max-w-[240px] md:mx-0">
            <HomeFounderOrbitLayer />
            <img
              src="/sia-ahmadi-720.webp"
              srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w"
              sizes="(min-width: 768px) 240px, 240px"
              alt={t("homePage.founder.imageAlt", "Sia Ahmadi, founder of Webimot Agency")}
              width={1200}
              height={1600}
              loading="lazy"
              decoding="async"
              className="relative w-full rounded-2xl border border-slate-200 object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
              {t("home.founder.badge")}
            </p>
            <h2 id="founder-heading" className="text-2xl font-bold text-slate-900 md:text-3xl">
              {t("about.founder.name")}
            </h2>
            <p className="mb-4 mt-1 text-sm font-medium text-primary">{t("about.founder.role")}</p>
            <p className="mb-4 leading-relaxed text-slate-600">{t("home.founder.text")}</p>
            <ul className="mb-5 flex flex-wrap gap-2" data-testid="list-founder-tags">
              {(t("home.founder.tags", { returnObjects: true }) as string[]).map((tag) => (
                <li key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                  {tag}
                </li>
              ))}
            </ul>
            <Link
              href="/sia-ahmadi"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
              data-testid="link-founder-bio"
            >
              {t("home.founder.link")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="mt-8 md:mt-10">
          <video
            className="block aspect-video w-full rounded-2xl border border-slate-200 bg-slate-950"
            src="/videos/meet-sia.mp4"
            poster="/videos/meet-sia-poster-960.webp"
            controls
            playsInline
            preload="none"
            aria-label={t("homeVideos.founder.aria", "Meet Sia: the story behind Webimot")}
          />
          <figcaption className="mt-3 text-sm text-slate-500">
            {t("homeVideos.founder.caption", "Meet Sia: the story behind Webimot, from Iran and Turkey to Amsterdam.")}{" "}
            <span dir="ltr" className="tabular-nums">(1:55)</span>
            {i18n.language !== "en" && <> {t("homeVideos.founder.englishNote", "")}</>}
          </figcaption>
        </figure>
        </div>
      </div>
    </section>
  );
}
