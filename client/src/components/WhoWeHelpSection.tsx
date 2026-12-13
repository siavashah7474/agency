import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "@/components/SectionEyebrow";
import { useLocalizedSystemsData, type HomeAudienceDef } from "@/data/systemsData";
import { HomeSectionBand } from "@/components/three/PageScenes";

const cardFocus =
  "block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

// Per-audience accent so the four cards read as a set, not copies.
const accent: Record<HomeAudienceDef["id"], { border: string; chip: string }> = {
  "small-business": { border: "border-t-secondary", chip: "bg-secondary/10 text-blue-700 border-secondary/20" },
  healthcare: { border: "border-t-blue-500", chip: "bg-blue-500/10 text-blue-700 border-blue-500/20" },
  "real-estate": { border: "border-t-emerald-500", chip: "bg-emerald-500/10 text-emerald-800 border-emerald-500/20" },
  "local-business": { border: "border-t-amber-500", chip: "bg-amber-500/10 text-amber-800 border-amber-500/25" },
};

/**
 * Home "who we help" section: four audience cards (small businesses, healthcare
 * centers, real estate, local businesses) sourced from HOME_AUDIENCES in systemsData.
 */
export default function WhoWeHelpSection() {
  const { t } = useTranslation();
  const { homeAudiences } = useLocalizedSystemsData();

  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 md:py-24" aria-labelledby="audience-heading">
      <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
      <HomeSectionBand scene="audience" />
      <div className="absolute top-0 left-1/2 h-px w-[600px] -translate-x-1/2 bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />

      <div className="container relative z-10 mx-auto px-6">
        <SectionHeader
          id="audience-heading"
          eyebrow={t("home.audience.eyebrow")}
          title={t("home.audience.title")}
          lead={t("home.audience.lead")}
          className="mb-12"
        />

        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {homeAudiences.map((audience) => {
            const linkLabel = t(`home.audience.links.${audience.id}`);
            return (
              <Link
                key={audience.id}
                href={audience.href}
                className={`group ${cardFocus}`}
                aria-label={`${audience.name}: ${linkLabel}`}
                data-testid={`card-audience-${audience.id}`}
              >
                <article className={`surface-card-interactive flex h-full flex-col overflow-hidden border-t-2 ${accent[audience.id].border}`}>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <h3 dir="auto" className="text-xl font-bold leading-tight text-slate-900">{audience.name}</h3>
                      <span className="text-3xl leading-none" aria-hidden="true">{audience.emoji}</span>
                    </div>
                    <p dir="auto" className="text-base font-medium leading-snug text-slate-800">{audience.tagline}</p>
                    <p dir="auto" className="mb-5 mt-3 text-sm leading-relaxed text-slate-600">{audience.description}</p>

                    <ul className="mb-6 flex flex-wrap gap-2" aria-label={t("home.audience.examplesLabel")}>
                      {audience.examples.map((example, i) => (
                        <li
                          key={i}
                          className={`rounded-full border px-3 py-1 text-xs font-medium ${accent[audience.id].chip}`}
                        >
                          {example}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-slate-900">
                      {linkLabel}
                      <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 h-px w-[600px] -translate-x-1/2 bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
    </section>
  );
}
