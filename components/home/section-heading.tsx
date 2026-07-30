import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  viewAllHref?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, viewAllHref, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        {eyebrow && <p className="text-sm font-medium uppercase tracking-wide text-primary">{eyebrow}</p>}
        <h2 className="mt-1 font-heading text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
        {description && <p className="mt-1.5 max-w-xl text-muted-foreground">{description}</p>}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View All
          <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
