"use client";

import { site } from "@/content/site";
import { formatTime, useNow } from "@/lib/hooks";

/** "14:32" in Pune. Renders "--:--" on the server, then the real time once mounted. */
export default function LocalTime({ className }: { className?: string }) {
  const now = useNow(15_000);
  return (
    <time className={className} suppressHydrationWarning>
      {formatTime(now, site.location.timeZone)}
    </time>
  );
}
