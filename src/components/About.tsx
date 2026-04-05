"use client";

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top: heading + two-column text with decorative image */}
        <div className="reveal mb-16 lg:mb-20">
          <p
            className="text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Hakkımızda
          </p>
          <h2
            className="font-heading font-semibold tracking-[-0.02em] mb-10 lg:mb-14"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              color: "var(--color-text)",
            }}
          >
            Yaşam Boyu Sağlık İçin
            <br />
            Bir Yolculuk
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left column: text paragraphs */}
            <div className="space-y-8 text-[1.125rem] leading-[1.8]" style={{ color: "#6B7280" }}>
              <p>
                Beşiktaş Dikilitaş&apos;ın sakin sokaklarında, Yenigelin
                Sokak&apos;ta kapılarını açan FOR LIFE STUDIO, İstanbul&apos;un
                en dinamik semtlerinden birinde huzurun ve hareketin buluşma
                noktası olarak doğdu.
              </p>
              <p>
                Stüdyomuz, şehrin koşturmacasından bir adım uzakta, kendinize
                zaman ayırabileceğiniz özel bir alan sunuyor. Deneyimli
                eğitmenlerimiz rehberliğinde sunduğumuz yoga ve pilates
                programları, yalnızca fiziksel güçlenmeyi değil; zihinsel
                dinginliği, esnekliği ve yaşam kalitesini artırmayı hedefliyor.
              </p>
            </div>

            {/* Right column: continued text + philosophy */}
            <div className="space-y-8 text-[1.125rem] leading-[1.8]" style={{ color: "#6B7280" }}>
              <p>
                Her seviyeye uygun derslerimizle, ister yeni başlayan ister
                ileri düzey olun, size özel bir deneyim yaşatıyoruz.
              </p>
              <p
                className="font-heading text-[1.25rem] leading-[1.7] italic"
                style={{ color: "var(--color-text)", borderLeft: "3px solid var(--color-accent)", paddingLeft: "1.25rem" }}
              >
                FOR LIFE STUDIO olarak felsefemiz basit: hareket, yaşamın
                kendisidir. Sizi de bu yolculuğa davet ediyoruz.
              </p>
            </div>
          </div>
        </div>

        {/* Stats band — full width, prominent */}
        <div className="reveal reveal-delay-1">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {/* Stat: Years */}
            <div
              className="rounded-2xl py-10 px-6 text-center"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <span
                className="block font-heading font-bold leading-none mb-3"
                style={{ fontSize: "clamp(2.75rem, 5vw, 4rem)", color: "var(--color-accent)" }}
              >
                4+
              </span>
              <span className="text-sm lg:text-base font-medium tracking-wide" style={{ color: "var(--color-text-muted)" }}>
                Yıllık Deneyim
              </span>
            </div>

            {/* Stat: Students */}
            <div
              className="rounded-2xl py-10 px-6 text-center"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <span
                className="block font-heading font-bold leading-none mb-3"
                style={{ fontSize: "clamp(2.75rem, 5vw, 4rem)", color: "var(--color-accent)" }}
              >
                500+
              </span>
              <span className="text-sm lg:text-base font-medium tracking-wide" style={{ color: "var(--color-text-muted)" }}>
                Mutlu Öğrenci
              </span>
            </div>

            {/* Stat: Classes */}
            <div
              className="rounded-2xl py-10 px-6 text-center"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <span
                className="block font-heading font-bold leading-none mb-3"
                style={{ fontSize: "clamp(2.75rem, 5vw, 4rem)", color: "var(--color-accent)" }}
              >
                20+
              </span>
              <span className="text-sm lg:text-base font-medium tracking-wide" style={{ color: "var(--color-text-muted)" }}>
                Haftalık Ders
              </span>
            </div>

            {/* Stat: Google Rating */}
            <div
              className="rounded-2xl py-10 px-6 text-center"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div className="flex items-baseline justify-center gap-1.5 mb-3">
                <span
                  className="font-heading font-bold leading-none"
                  style={{ fontSize: "clamp(2.75rem, 5vw, 4rem)", color: "var(--color-accent)" }}
                >
                  4
                </span>
                <svg className="w-7 h-7 -mt-2" fill="var(--color-accent)" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <span className="text-sm lg:text-base font-medium tracking-wide" style={{ color: "var(--color-text-muted)" }}>
                Google Puan
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
