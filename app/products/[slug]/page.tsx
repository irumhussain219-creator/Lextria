import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ImageGallery } from "@/components/products/image-gallery";
import { AddToCartPanel } from "@/components/products/add-to-cart-panel";
import { ProductTabs } from "@/components/products/product-tabs";
import { ReviewSummary } from "@/components/products/review-summary";
import { ReviewCard } from "@/components/products/review-card";
import { FrequentlyBoughtTogether } from "@/components/products/frequently-bought-together";
import { ProductRail } from "@/components/home/product-rail";
import { StarRating } from "@/components/shared/star-rating";
import { PriceDisplay } from "@/components/shared/price-display";
import { AvailabilityIndicator } from "@/components/shared/availability-indicator";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { getCategoryBySlug, getSubcategory } from "@/constants/categories";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
  getFrequentlyBoughtWith,
} from "@/services/product-service";
import { getReviewsForProduct, getReviewSummary } from "@/services/review-service";
import { getDiscountPercentage } from "@/types/product";
import { SITE_CONFIG } from "@/constants/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.category);
  const subcategory = getSubcategory(product.category, product.subcategory);
  const related = getRelatedProducts(product, 8);
  const bundle = getFrequentlyBoughtWith(product);
  const reviews = getReviewsForProduct(product.id);
  const reviewSummary = getReviewSummary(product.id);
  const discount = getDiscountPercentage(product);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.shortDescription,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      url: `${SITE_CONFIG.url}/products/${product.slug}`,
      priceCurrency: "USD",
      price: product.price,
      availability:
        product.availability === "out-of-stock" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
    aggregateRating: reviewSummary.total
      ? {
          "@type": "AggregateRating",
          ratingValue: reviewSummary.average,
          reviewCount: reviewSummary.total,
        }
      : undefined,
  };

  return (
    <main className="flex flex-1 flex-col gap-12 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            ...(category ? [{ label: category.name, href: `/categories/${category.slug}` }] : []),
            ...(subcategory
              ? [{ label: subcategory.name, href: `/categories/${product.category}/${product.subcategory}` }]
              : []),
            { label: product.name },
          ]}
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <ImageGallery images={product.images} alt={product.name} />

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-primary">{product.brand}</p>
            <h1 className="mt-1 font-heading text-3xl font-bold text-foreground">{product.name}</h1>
          </div>

          <a href="#reviews" className="flex w-fit items-center gap-2">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          </a>

          <div className="flex items-center gap-3">
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="lg" />
            {discount > 0 && <Badge className="bg-accent text-accent-foreground">Save {discount}%</Badge>}
          </div>

          <AvailabilityIndicator availability={product.availability} />
          <p className="text-muted-foreground">{product.shortDescription}</p>
          <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>

          <AddToCartPanel product={product} />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProductTabs product={product} />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <FrequentlyBoughtTogether product={product} bundle={bundle} />
      </div>

      <div id="reviews" className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-semibold text-foreground">Customer Reviews</h2>
        <div className="mt-4">
          <ReviewSummary summary={reviewSummary} />
        </div>
        <div className="mt-6 divide-y divide-border">
          {reviews.length ? (
            reviews.map((review) => <ReviewCard key={review.id} review={review} />)
          ) : (
            <p className="py-6 text-sm text-muted-foreground">Be the first to review this product.</p>
          )}
        </div>
      </div>

      <ProductRail eyebrow="You Might Also Like" title="Related Products" products={related} />
    </main>
  );
}
