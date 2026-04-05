export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--color-primary)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Left — Brand */}
          <div>
            <p className="font-heading text-xl text-white tracking-wide mb-4">
              FOR LIFE{" "}
              <span style={{ color: "var(--color-accent)" }}>STUDIO</span>
            </p>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Beşiktaş&apos;ın kalbinde, bedeninizi ve zihninizi dönüştüren
              profesyonel yoga ve pilates deneyimi.
            </p>
          </div>

          {/* Center — Quick links */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              Hızlı Bağlantılar
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Ana Sayfa", href: "#hero" },
                { label: "Hakkımızda", href: "#about" },
                { label: "Hizmetler", href: "#services" },
                { label: "Yorumlar", href: "#reviews" },
                { label: "İletişim", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/60 text-sm hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right — Contact */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              İletişim Bilgileri
            </p>
            <div className="space-y-4">
              <a
                href="tel:+905340864699"
                className="flex items-center gap-3 text-white/60 text-sm hover:text-white transition-colors duration-200"
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                +90 534 086 46 99
              </a>
              <div className="flex items-start gap-3 text-white/60 text-sm">
                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span>
                  Dikilitaş, Yenigelin Sk No:20/A,
                  <br />
                  34349 Beşiktaş/İstanbul
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              &copy; 2026 FOR LIFE STUDIO. Tüm hakları saklıdır.
            </p>
            <a
              href="https://www.instagram.com/forlifestudio_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 text-sm hover:text-white/60 transition-colors duration-200"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
