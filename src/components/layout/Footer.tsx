import { navLinks, site } from "@/data/site";
import { Flower } from "@/components/ui/Flower";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-pine text-cream">
      {/* Motifs floraux discrets */}
      <Flower
        size={120}
        petalColor="rgba(245,239,224,0.07)"
        centerColor="rgba(245,239,224,0.10)"
        className="pointer-events-none absolute -left-8 -top-8"
      />
      <Flower
        size={150}
        petalColor="rgba(245,239,224,0.06)"
        centerColor="rgba(245,239,224,0.09)"
        className="pointer-events-none absolute -bottom-12 -right-10"
      />

      <div className="container-blossom relative z-10 py-16">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex items-center gap-3">
            <Flower size={34} petalColor="var(--salmon)" centerColor="var(--mustard)" />
            <span className="font-display text-3xl font-semibold text-cream">
              Blossom
            </span>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-body text-cream/90 transition-colors duration-200 hover:text-mustard"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-cream/90 transition-colors duration-200 hover:text-mustard"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
            </svg>
            {site.instagramHandle}
          </a>

          <div className="h-px w-24 bg-cream/20" />

          <p className="font-body text-sm text-cream/80">
            © {year} Blossom, site par{" "}
            <a
              href={site.author.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cream underline-offset-4 hover:text-mustard hover:underline"
            >
              {site.author.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
