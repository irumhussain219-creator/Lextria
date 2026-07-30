import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  href: string;
  name: string;
  description?: string;
  image: string;
  productCount?: number;
  className?: string;
}

export function CategoryCard({ href, name, description, image, productCount, className }: CategoryCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-xl",
        className
      )}
    >
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="relative flex flex-col gap-1 p-5 text-white">
        {productCount != null && (
          <span className="text-xs font-medium uppercase tracking-wide text-white/70">
            {productCount} Products
          </span>
        )}
        <h3 className="font-heading text-xl font-semibold">{name}</h3>
        {description && <p className="line-clamp-2 text-sm text-white/80">{description}</p>}
      </div>
    </Link>
  );
}
