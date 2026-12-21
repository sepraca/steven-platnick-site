import { ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Steven Platnick</span>
        <a
          href="https://platnickremotesensing.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-accent"
        >
          Platnick Remote Sensing &amp; Science, LLC
          <ExternalLink size={12} aria-hidden />
        </a>
      </div>
    </footer>
  );
}
