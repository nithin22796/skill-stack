"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, Newspaper } from "lucide-react";

const LINKS = [
  { href: "/roadmaps", label: "Roadmaps", icon: Map },
  { href: "/blog", label: "Blog", icon: Newspaper },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1">
      {LINKS.map((link) => {
        const isActive = pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <link.icon className="size-4" />
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
