import Image from "next/image";
import { getImage } from "@/lib/images";
import { Icon } from "@/components/ui/Icon";
import { WovenPattern } from "@/components/ui/WovenPattern";

type Ratio = "1/1" | "4/3" | "3/2" | "16/9" | "3/4" | "8/3";

const ratioClass: Record<Ratio, string> = {
  "1/1": "aspect-square",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-video",
  "3/4": "aspect-[3/4]",
  "8/3": "aspect-[8/3]",
};

/**
 * Renders a photo from the image manifest, or a neutral off-white placeholder
 * when the file isn't there yet (brief §13.1: product photos on #F6F9F5,
 * 1:1 for cards, 4:3 for sections).
 *
 * - fit="contain" for product photos (whole product visible on off-white)
 * - fit="cover" for factory photos
 */
export function SmartImage({
  imageKey,
  alt,
  ratio = "4/3",
  fit = "contain",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className = "",
  placeholderLabel,
}: {
  imageKey: string;
  alt: string;
  /** "auto" = the photo's own aspect ratio, so nothing is cropped */
  ratio?: Ratio | "auto";
  fit?: "contain" | "cover";
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Small caption shown on the placeholder */
  placeholderLabel?: string;
}) {
  const img = getImage(imageKey);
  const auto = ratio === "auto";

  return (
    <div
      className={`relative overflow-hidden bg-offwhite ${auto ? (img ? "" : ratioClass["3/4"]) : ratioClass[ratio]} ${className}`}
      style={auto && img ? { aspectRatio: `${img.width} / ${img.height}` } : undefined}
    >
      {img ? (
        <Image
          src={img.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className={fit === "contain" ? "object-contain p-[6%]" : "object-cover"}
        />
      ) : (
        <ImagePlaceholder label={placeholderLabel} alt={alt} />
      )}
    </div>
  );
}

export function ImagePlaceholder({ label, alt }: { label?: string; alt: string }) {
  return (
    <div role="img" aria-label={alt} className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-offwhite text-brand/35">
      <WovenPattern tone="light" cols={3} rows={3} className="absolute inset-0 m-auto h-[62%] w-[62%]" />
      <Icon name="image" className="relative size-8" strokeWidth={1.5} />
      {label && <span className="relative px-4 text-center text-xs font-medium tracking-wide text-grey/70">{label}</span>}
    </div>
  );
}
