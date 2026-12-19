"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, site } from "@/content/site";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname() || "/";
  return (
    <header className="shell flex items-baseline justify-between gap-6 pb-4 pt-7 md:pt-9">
      <Link href="/" className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-5 text-[15px] sm:gap-7">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("link", active ? "text-ink" : "text-muted")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
