import { Link } from "wouter";
import { textLink } from "@/components/home2027/style";

// Author box shown at the end of every blog post. The blog is English only, and every
// post is written by the founder, so the text is fixed here.
export default function AuthorBox() {
  return (
    <aside className="mt-16 grid gap-6 rounded-[1.75rem] bg-[#e9f0f9] p-6 sm:grid-cols-[7rem_1fr] sm:p-9" aria-label="About the author" data-testid="author-box">
      <img src="/sia-ahmadi-480.webp" alt="Sia Ahmadi, founder of Webimot" width={1200} height={1600} loading="lazy" decoding="async" className="h-28 w-28 rounded-2xl object-cover object-top" />
      <div className="min-w-0">
        <p className="text-xl font-semibold text-[#0b1b34]">Written by Sia Ahmadi</p>
        <p className="mt-2 leading-relaxed text-slate-600">
          Sia founded Webimot in Amsterdam in January 2025 and helps small and mid-size companies turn manual, scattered work
          into clear digital systems. Since 2021 Sia has worked in sales and marketing for private clinics, and knows from the
          inside how time and customers get lost between the first message and the sale.
        </p>
        <Link href="/sia-ahmadi" className={`mt-3 ${textLink}`} data-testid="link-author-profile">See Sia's full profile</Link>
      </div>
    </aside>
  );
}
