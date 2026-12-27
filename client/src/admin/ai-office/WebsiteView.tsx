import { ArrowLeft, ArrowRight, ExternalLink, Monitor, RotateCw, Smartphone, Tablet } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Website: the public site inside the office, so a page can be checked without leaving it.
// The frame shows this same site (same origin), so every link in it keeps working and the
// address field follows along. Your own visits while signed in stay out of the site's counter.

type Device = "desktop" | "tablet" | "phone";
const DEVICES: { id: Device; label: string; width?: number; Icon: typeof Monitor }[] = [
  { id: "desktop", label: "Computer", Icon: Monitor },
  { id: "tablet", label: "Tablet", width: 768, Icon: Tablet },
  { id: "phone", label: "Phone", width: 390, Icon: Smartphone },
];

const QUICK: { path: string; label: string }[] = [
  { path: "/", label: "Home" },
  { path: "/systems", label: "Systems" },
  { path: "/industries/growing-companies", label: "Growing companies" },
  { path: "/clinics", label: "Clinics" },
  { path: "/blog", label: "Blog" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
  { path: "/nl", label: "Dutch" },
];

/** Turns what was typed into a path on this site, or says why it can't be opened here. */
export function toSitePath(raw: string, origin: string): { path: string } | { error: string } {
  const text = raw.trim();
  if (!text) return { path: "/" };
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : text.startsWith("/") ? text : /^[^/\s]+\.[a-z]{2,}(\/|$)/i.test(text) ? `https://${text}` : `/${text}`, origin);
  } catch {
    return { error: "That doesn't look like a page address." };
  }
  const here = new URL(origin).hostname.replace(/^www\./, "");
  const host = url.hostname.replace(/^www\./, "");
  if (host !== here && host !== "webimot.com") return { error: "Only pages of this website open here. Other sites open in a new tab." };
  if (/^\/admin(\/|$)/.test(url.pathname)) return { error: "The admin area doesn't open inside itself." };
  return { path: url.pathname + url.search + url.hash };
}

export default function WebsiteView() {
  const frame = useRef<HTMLIFrameElement>(null);
  const seen = useRef("/"); // the last address read from the frame
  const [src, setSrc] = useState("/");
  const [shown, setShown] = useState("/"); // where the frame really is, after links inside it
  const [typed, setTyped] = useState("/");
  const [device, setDevice] = useState<Device>("desktop");
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState<string>();
  const [pages, setPages] = useState<string[]>([]);
  const [reloads, setReloads] = useState(0);

  // Every page in the sitemap becomes a suggestion in the address field.
  useEffect(() => {
    let alive = true;
    fetch("/sitemap.xml")
      .then((r) => (r.ok ? r.text() : ""))
      .then((xml) => {
        if (!alive) return;
        const found = Array.from(xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g), (m) => {
          try {
            return new URL(m[1]).pathname;
          } catch {
            return "";
          }
        }).filter(Boolean);
        setPages(Array.from(new Set(found)).sort());
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const open = (raw: string) => {
    const r = toSitePath(raw, window.location.origin);
    if ("error" in r) return setNote(r.error);
    setNote(undefined);
    seen.current = r.path;
    setTyped(r.path);
    setShown(r.path);
    if (r.path === src) setReloads((n) => n + 1);
    else setSrc(r.path);
    setLoading(true);
  };

  // Follows links clicked inside the frame (same site, so its address can be read).
  const follow = () => {
    try {
      const l = frame.current?.contentWindow?.location;
      if (!l || l.href === "about:blank") return;
      const path = l.pathname + l.search + l.hash;
      if (path === seen.current) return;
      seen.current = path;
      setShown(path);
      // Don't overwrite an address that is being typed.
      if (document.activeElement?.id !== "ao-site-address") setTyped(path);
    } catch {
      /* the frame left this site: keep the last address we know */
    }
  };
  useEffect(() => {
    const t = window.setInterval(follow, 1000);
    return () => window.clearInterval(t);
  }, []);

  const history = (step: -1 | 1) => {
    try {
      frame.current?.contentWindow?.history.go(step);
    } catch {
      /* nothing to go back to */
    }
  };
  const reload = () => {
    setLoading(true);
    try {
      frame.current?.contentWindow?.location.reload();
    } catch {
      setReloads((n) => n + 1);
    }
  };

  const width = DEVICES.find((d) => d.id === device)!.width;
  const quick = pages.length ? QUICK.filter((q) => pages.includes(q.path)) : QUICK;
  const iconButton = "grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-200 dark:hover:bg-slate-800";

  return (
    <div className="flex h-[82dvh] min-h-[460px] flex-col lg:h-full">
      <div className="border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center">
            <button type="button" onClick={() => history(-1)} className={iconButton} aria-label="Back">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => history(1)} className={iconButton} aria-label="Forward">
              <ArrowRight className="h-4 w-4" />
            </button>
            <button type="button" onClick={reload} className={iconButton} aria-label="Reload this page">
              <RotateCw className={`h-4 w-4 ${loading ? "animate-spin motion-reduce:animate-none" : ""}`} />
            </button>
          </div>

          <form
            className="flex min-w-[12rem] flex-1 items-center rounded-full border border-slate-300 bg-slate-50 pl-3 focus-within:border-blue-600 dark:border-slate-700 dark:bg-slate-950"
            onSubmit={(e) => {
              e.preventDefault();
              open(typed);
            }}
          >
            <label htmlFor="ao-site-address" className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
              webimot.com
            </label>
            <input
              id="ao-site-address"
              list="ao-site-pages"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onFocus={(e) => e.target.select()}
              spellCheck={false}
              autoComplete="off"
              className="h-9 min-w-0 flex-1 bg-transparent px-1 text-sm text-slate-900 outline-none dark:text-slate-100"
            />
            <datalist id="ao-site-pages">
              {pages.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>
            <button type="submit" className="mr-1 h-7 shrink-0 rounded-full bg-slate-900 px-3 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
              Open
            </button>
          </form>

          <div className="flex rounded-full border border-slate-300 p-0.5 dark:border-slate-700" role="group" aria-label="Screen size">
            {DEVICES.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={device === id}
                onClick={() => setDevice(id)}
                title={label}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium ${device === id ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}
              >
                <Icon className="h-3.5 w-3.5" /> <span className="hidden xl:inline">{label}</span>
                <span className="sr-only xl:hidden">{label}</span>
              </button>
            ))}
          </div>

          <a
            href={shown}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-slate-300 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ExternalLink className="h-3.5 w-3.5" /> <span className="hidden sm:inline">New tab</span>
            <span className="sr-only sm:hidden">Open in a new tab</span>
          </a>
        </div>

        <nav className="mt-2 flex gap-1.5 overflow-x-auto pb-0.5" aria-label="Main pages">
          {quick.map((q) => {
            const on = shown.split(/[?#]/)[0].replace(/\/$/, "") === q.path.replace(/\/$/, "");
            return (
              <button
                key={q.path}
                type="button"
                onClick={() => open(q.path)}
                aria-current={on ? "page" : undefined}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${on ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"}`}
              >
                {q.label}
              </button>
            );
          })}
          {pages.length > 0 && <span className="ml-auto shrink-0 self-center pl-2 text-[11px] text-slate-500 dark:text-slate-400">{pages.length} pages: type in the address field to find one</span>}
        </nav>

        {note && (
          <p role="alert" className="mt-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
            {note}
          </p>
        )}
      </div>

      <div className={`min-h-0 flex-1 ${width ? "overflow-auto bg-slate-200 p-3 dark:bg-slate-950 sm:p-5" : "bg-white"}`}>
        <iframe
          key={reloads}
          ref={frame}
          src={src}
          title="The Webimot website"
          onLoad={() => {
            setLoading(false);
            follow();
          }}
          className={`block h-full bg-white ${width ? "mx-auto rounded-2xl border border-slate-300 shadow-lg dark:border-slate-700" : "w-full"}`}
          style={width ? { width, maxWidth: "none" } : undefined}
        />
      </div>
    </div>
  );
}
