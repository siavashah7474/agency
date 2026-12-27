import { useQuery } from "@tanstack/react-query";
import { useL, useSiteLang } from "@/i18n/useDigital";

// View counts per blog post from /api/blog-views (Google Analytics once it is connected,
// otherwise the last 30 days from Vercel Web Analytics or our own counter). Labels stay hidden until a post has MIN_VIEWS_TO_SHOW views, so new
// posts don't show "2 views". If the API is unreachable (local dev, prerender), nothing shows.
export const MIN_VIEWS_TO_SHOW = 10;

type BlogViews = { views: Record<string, number>; period: "all" | "30d" | "none" };

export function useBlogViews() {
  return useQuery<BlogViews>({
    queryKey: ["/api/blog-views"],
    queryFn: async () => {
      const r = await fetch("/api/blog-views");
      if (!r.ok) throw new Error(String(r.status));
      return (await r.json()) as BlogViews;
    },
    staleTime: 60 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  });
}

export function formatViews(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(n);
}

// The label text for one post, or null when it should stay hidden.
export function useViewsLabel(slug: string): { text: string; title: string } | null {
  const { data } = useBlogViews();
  const L = useL();
  const lang = useSiteLang();
  const n = data?.views?.[slug];
  if (!data || !n || n < MIN_VIEWS_TO_SHOW) return null;
  const views = L("views", "keer bekeken", "görüntülenme");
  const all = `${n.toLocaleString(lang)} ${views}`;
  return {
    text: `${formatViews(n)} ${views}`,
    title: data.period === "30d" ? L(`${all} in the last 30 days`, `${all} in de laatste 30 dagen`, `Son 30 günde ${all}`) : all,
  };
}
