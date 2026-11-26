import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="section-pad border-t border-line py-8">
      <div className="container-shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg font-semibold text-ink">
          {siteConfig.brand}
          <span className="text-teal">.</span>
        </p>
        <p className="text-sm text-ink-muted">
          © 2026 {siteConfig.name}. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
