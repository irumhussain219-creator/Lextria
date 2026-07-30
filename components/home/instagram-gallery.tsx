import Image from "next/image";
import { InstagramIcon } from "@/components/shared/social-icons";
import { SectionHeading } from "@/components/home/section-heading";
import { SITE_CONFIG } from "@/constants/site";
import { placeholderImage } from "@/lib/placeholder-image";

const GALLERY_IMAGES = Array.from({ length: 6 }, (_, i) => placeholderImage(`insta-gallery-${i}`, 500, 500));

export function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Follow Along" title="@lextria on Instagram" />
      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-6">
        {GALLERY_IMAGES.map((image, index) => (
          <a
            key={image}
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden rounded-xl bg-muted"
            aria-label={`View Instagram post ${index + 1}`}
          >
            <Image
              src={image}
              alt="Lextria on Instagram"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 33vw, 16vw"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/40 group-hover:opacity-100">
              <InstagramIcon className="size-6 text-white" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
