import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { Calendar, Clock, Eye } from "lucide-react";
import { useViewsLabel } from "@/hooks/use-blog-views";
import type { BlogImage } from "@/data/blog";

interface BlogCardProps {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  slug: string;
  readTime?: string;
  image?: BlogImage;
}

export default function BlogCard({ title, excerpt, category, date, slug, readTime, image }: BlogCardProps) {
  const views = useViewsLabel(slug);
  return (
    <Card className="surface-card-interactive flex h-full flex-col overflow-hidden border-card-border">
      {image && (
        <img
          src={image.src.replace(/\.webp$/, "-800.webp")}
          alt=""
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover"
        />
      )}
      <CardHeader className="flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <Badge variant="secondary">{category}</Badge>
          <span className="flex items-center gap-1 text-xs text-slate-600">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">Published </span>{date}
          </span>
          {readTime && (
            <span className="flex items-center gap-1 text-xs text-slate-600">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {readTime}
            </span>
          )}
          {views && (
            <span className="flex items-center gap-1 text-xs text-slate-600" title={views.title} data-testid={`text-views-${slug}`}>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {views.text}
            </span>
          )}
        </div>
        <CardTitle className="line-clamp-2 text-xl leading-snug text-slate-900">
          <Link href={`/blog/${slug}`} className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {title}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-3 text-sm leading-relaxed text-slate-600">{excerpt}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <Link
          href={`/blog/${slug}`}
          data-testid={`button-read-${slug}`}
          className={buttonVariants({ variant: "outline", className: "w-full" })}
          aria-label={`Read more: ${title}`}
        >
          Read More
        </Link>
      </CardContent>
    </Card>
  );
}
