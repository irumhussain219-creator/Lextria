import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/services/blog-service";
import { formatDate } from "@/lib/format";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, images: [{ url: post.coverImage }] },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post, 3);

  return (
    <main className="flex flex-1 flex-col pb-20">
      <div className="mx-auto w-full max-w-3xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
      </div>

      <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">{post.category}</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">{post.title}</h1>

        <div className="mt-4 flex items-center gap-3">
          <div className="relative size-10 overflow-hidden rounded-full bg-muted">
            <Image src={post.authorAvatar} alt={post.author} fill className="object-cover" sizes="40px" />
          </div>
          <div className="text-sm">
            <p className="font-medium text-foreground">{post.author}</p>
            <p className="text-muted-foreground">
              {formatDate(post.publishedAt)} &middot; {post.readTimeMinutes} min read
            </p>
          </div>
        </div>

        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
          <Image src={post.coverImage} alt={post.title} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
        </div>

        <div className="prose prose-neutral mt-8 max-w-none prose-headings:font-heading prose-a:text-primary">
          <p>{post.content}</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">More on {post.category}</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {relatedPosts.map((related) => (
              <Link key={related.id} href={`/blog/${related.slug}`} className="group flex flex-col gap-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={related.coverImage}
                    alt={related.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="33vw"
                  />
                </div>
                <h3 className="line-clamp-2 text-sm font-medium text-foreground group-hover:text-primary">
                  {related.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
