import { cn } from "@/lib/utils";

/** A page section: a hairline, a small heading in the left column, content on the right. */
export default function Section({
  title,
  id,
  children,
  className,
  aside,
  index = 0,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** Small text under the heading (desktop left column). */
  aside?: React.ReactNode;
  /** Entrance stagger position. */
  index?: number;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("shell enter mt-24 md:mt-32", className)}
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="grid gap-6 border-t border-rule pt-6 md:grid-cols-[11rem_1fr] md:gap-10">
        <div>
          <h2 id={headingId} className="text-[15px] font-semibold leading-snug">
            {title}
          </h2>
          {aside && <div className="mt-2 text-[14px] leading-snug text-muted">{aside}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
