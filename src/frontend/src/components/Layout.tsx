import type { ReactNode } from "react";

interface LayoutProps {
  favCount: number;
  onToggleFavorites: () => void;
  children: ReactNode;
}

const NAV_LINKS = [
  { label: "Home", href: "https://hubcity.net" },
  { label: "Other Tools", href: "https://hubcity.net/businesstools.html" },
  { label: "Crypto Tools", href: "https://hubcity.net/cryptotools.html" },
  { label: "Contact Us", href: "https://hubcity.net/contacthubcity.html" },
];

export default function Layout({
  favCount,
  onToggleFavorites,
  children,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75c-1.03 0-1.9-.4-2.593-1.01l-.547-.548z"
                />
              </svg>
            </div>
            <span className="text-base font-bold text-foreground font-display whitespace-nowrap">
              TIGOY.com | BrandGen
            </span>
          </div>

          {/* Nav links */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg hover:bg-muted transition-colors duration-200"
                data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Saved button */}
          <button
            type="button"
            onClick={onToggleFavorites}
            className="text-sm font-bold text-primary bg-accent/10 hover:bg-accent/20 px-4 py-2 rounded-full transition-colors duration-200 flex-shrink-0 whitespace-nowrap"
            data-ocid="nav.saved_names.button"
            aria-label={`View saved names, ${favCount} saved`}
          >
            Saved Names ({favCount})
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <nav
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4"
            aria-label="Footer navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} TIGOY.com | BrandGen. All rights
            reserved. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
