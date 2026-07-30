import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/home/section-heading";
import { getLatestPosts } from "@/services/blog-service";
import { formatDate } from "@/lib/format";

export function BlogPreview() {
  const posts = getLatestPosts(3);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="From the Blog" title="Guides &amp; tips for everyday living" viewAllHref="/blog" />
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col gap-3">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-primary">{post.category}</p>
              <h3 className="mt-1 line-clamp-2 font-heading text-lg font-semibold text-foreground group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {formatDate(post.publishedAt)} &middot; {post.readTimeMinutes} min read
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
