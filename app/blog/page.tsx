import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { getAllPosts } from "@/services/blog-service";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides and tips on pet care, grocery, and household living from the Lextria team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="flex flex-1 flex-col pb-20">
      <PageHeader title="The Lextria Blog" description="Guides and tips for pets, pantry, and home." />
      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col gap-3">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-primary">{post.category}</p>
              <h2 className="mt-1 line-clamp-2 font-heading text-lg font-semibold text-foreground group-hover:text-primary">
                {post.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {formatDate(post.publishedAt)} &middot; {post.readTimeMinutes} min read
              </p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
