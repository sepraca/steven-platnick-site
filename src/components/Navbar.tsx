"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, Menu, X } from "lucide-react";

const links: { href: string; label: string; external?: boolean }[] = [
  { href: "/", label: "About" },
  { href: "/cv", label: "CV" },
  { href: "/publications", label: "Publications" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  {
    href: "https://platnickremotesensing.com/",
    label: "Consulting (LLC)",
    external: true,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-border bg-surface/80 backdrop-blur sticky top-0 z-30">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/images/logo.png"
                alt=""
                fill
                sizes="36px"
                className="object-cover scale-[0.92]"
              />
            </span>
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
              Steven Platnick
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-1">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${
                    link.external ? "inline-flex items-center gap-1 " : ""
                  }${
                    active
                      ? "text-accent font-medium"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {link.external && <ExternalLink size={12} aria-hidden />}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="sm:hidden p-2 -mr-2 text-foreground"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <nav className="sm:hidden pb-4 flex flex-col gap-1">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${
                    link.external ? "inline-flex items-center gap-1 " : ""
                  }${
                    active
                      ? "text-accent font-medium bg-background"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {link.external && <ExternalLink size={12} aria-hidden />}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
