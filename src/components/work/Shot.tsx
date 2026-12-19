import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A project screenshot in a paper frame. Inside a `.pan` parent it slowly scrolls
 * down the page on hover (see globals.css). No JS needed to show it.
 */
export default function Shot({
  src,
  alt,
  sizes,
  priority = false,
  className,
  tint,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Optional faint background colour (project accent). */
  tint?: string;
}) {
  return (
    <div
      className={cn(
        "shot relative aspect-[16/10] overflow-hidden rounded-[10px] border border-rule bg-paper-2 transition-colors duration-300",
        className,
      )}
      style={tint ? { backgroundColor: `color-mix(in srgb, ${tint} 10%, var(--color-paper-2))` } : undefined}
    >
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
