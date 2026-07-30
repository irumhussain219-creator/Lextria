import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { ProductRail } from "@/components/home/product-rail";
import { SeasonalPromotions } from "@/components/home/seasonal-promotions";
import { BrandsStrip } from "@/components/home/brands-strip";
import { WhyShopWithUs } from "@/components/home/why-shop-with-us";
import { CustomerReviews } from "@/components/home/customer-reviews";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { BlogPreview } from "@/components/home/blog-preview";
import {
  getFeaturedProducts,
  getTrendingProducts,
  getNewArrivals,
  getBestSellers,
  getDealProducts,
} from "@/services/product-service";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const featured = getFeaturedProducts(8);
  const trending = getTrendingProducts(8);
  const newArrivals = getNewArrivals(8);
  const bestSellers = getBestSellers(8);
  const deals = getDealProducts(8);

  return (
    <main className="flex flex-1 flex-col gap-16 pb-20 sm:gap-20">
      <HeroSection />
      <FeaturedCategories />
      <ProductRail
        eyebrow="Hand-Picked"
        title="Featured Products"
        description="Our team's top picks this month."
        viewAllHref="/shop"
        products={featured}
      />
      <ProductRail
        eyebrow="Popular Right Now"
        title="Trending Products"
        viewAllHref="/shop?sort=rating"
        products={trending}
      />
      <SeasonalPromotions />
      <ProductRail
        eyebrow="Just Landed"
        title="New Arrivals"
        viewAllHref="/shop?sort=newest"
        products={newArrivals}
      />
      <ProductRail
        eyebrow="Customer Favorites"
        title="Best Sellers"
        viewAllHref="/shop?sort=bestsellers"
        products={bestSellers}
      />
      <ProductRail
        eyebrow="Limited Time"
        title="Today's Deals"
        viewAllHref="/shop?deals=true"
        products={deals}
      />
      <BrandsStrip />
      <WhyShopWithUs />
      <CustomerReviews />
      <NewsletterSection />
      <InstagramGallery />
      <BlogPreview />
    </main>
  );
}
