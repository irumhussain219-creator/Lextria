import type { Review } from "@/types/review";
import type { Product } from "@/types/product";

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function mulberry32(seed: number) {
  let a = seed;
  return function random(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededRandom(seed: string, min: number, max: number): number {
  const rand = mulberry32(hashString(seed));
  return min + rand() * (max - min);
}

function pick<T>(seed: string, items: T[]): T {
  const index = Math.floor(seededRandom(seed, 0, items.length));
  return items[Math.min(index, items.length - 1)];
}

const FIRST_NAMES = ["Sarah", "Michael", "Jessica", "David", "Emily", "James", "Ashley", "Chris", "Amanda", "Daniel", "Megan", "Ryan", "Lauren", "Kevin", "Rachel", "Brian", "Nicole", "Justin", "Stephanie", "Andrew"];
const LAST_INITIALS = ["B.", "M.", "T.", "R.", "K.", "S.", "H.", "C.", "L.", "W.", "D.", "P."];

const TITLES_BY_TIER: Record<number, string[]> = {
  5: ["Exceeded my expectations", "Will definitely buy again", "Fantastic quality", "Exactly what I needed", "Highly recommend"],
  4: ["Really good value", "Solid choice", "Happy with this purchase", "Works great overall"],
  3: ["Does the job", "Decent for the price", "Pretty good, minor issues"],
};

const COMMENTS_BY_CATEGORY: Record<string, Record<number, string[]>> = {
  "pet-supplies": {
    5: [
      "My pet absolutely loves this — I've already reordered.",
      "Noticed a difference within the first week. Couldn't be happier.",
      "Great quality and arrived well packaged.",
      "This has become a staple in our house, highly recommend.",
    ],
    4: [
      "Good product overall, just wish it came in a bigger size.",
      "My pet likes it, packaging could be a bit sturdier.",
      "Solid quality for the price, would buy again.",
    ],
    3: [
      "It's fine — does what it says but nothing special.",
      "My pet took a little while to warm up to it.",
    ],
  },
  grocery: {
    5: [
      "Tastes fresh and arrived well before the best-by date.",
      "Better flavor than the pricier brand I used to buy.",
      "Great addition to our weekly grocery order.",
      "Perfectly packaged and tastes amazing.",
    ],
    4: [
      "Good flavor, would buy again but wish it were a bit cheaper.",
      "Solid everyday option for our kitchen.",
      "Tastes good, packaging was slightly dented on arrival.",
    ],
    3: [
      "It's okay, fairly average compared to similar products.",
      "Flavor was a bit milder than I expected.",
    ],
  },
  "household-essentials": {
    5: [
      "Works exactly as advertised, will keep this in our regular rotation.",
      "Cuts through mess with minimal effort, very happy with it.",
      "Great scent without being overpowering.",
      "Noticeably better than our old brand.",
    ],
    4: [
      "Does a good job, just takes a little more product than expected.",
      "Solid everyday essential, would recommend.",
      "Works well, bottle design could be improved.",
    ],
    3: [
      "It's average — gets the job done but nothing stands out.",
      "Fine for light cleaning, not great for tougher jobs.",
    ],
  },
};

function ratingTier(rating: number): 5 | 4 | 3 {
  if (rating >= 4.5) return 5;
  if (rating >= 3.5) return 4;
  return 3;
}

export function generateReviewsForProduct(product: Product): Review[] {
  const count = Math.round(seededRandom(`${product.slug}-review-count`, 3, 7));
  const created = new Date(product.createdAt).getTime();
  const now = new Date("2026-07-28T00:00:00.000Z").getTime();

  return Array.from({ length: count }, (_, i) => {
    const seed = `${product.slug}-review-${i}`;
    const variance = seededRandom(seed, -0.6, 0.5);
    const rating = Math.min(5, Math.max(2, Math.round(product.rating + variance)));
    const tier = ratingTier(rating);
    const commentPool = COMMENTS_BY_CATEGORY[product.category][tier];
    const titlePool = TITLES_BY_TIER[tier];
    const firstName = pick(`${seed}-first`, FIRST_NAMES);
    const lastInitial = pick(`${seed}-last`, LAST_INITIALS);
    const timestamp = created + seededRandom(seed, 0.05, 0.95) * Math.max(now - created, 86400000);

    return {
      id: `${product.id}-rev-${i + 1}`,
      productId: product.id,
      author: `${firstName} ${lastInitial}`,
      rating,
      title: pick(`${seed}-title`, titlePool),
      comment: pick(`${seed}-comment`, commentPool),
      date: new Date(timestamp).toISOString(),
      verifiedPurchase: seededRandom(seed, 0, 1) > 0.15,
      helpfulCount: Math.round(seededRandom(`${seed}-helpful`, 0, 48)),
    };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
