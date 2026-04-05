"use client";

const services = [
  {
    title: "Yoga Dersleri",
    description:
      "Hatha, Vinyasa ve Restoratif yoga seanslarıyla bedeninizi güçlendirin, zihninizi sakinleştirin. Tüm seviyelere uygun programlarla iç dengenizi keşfedin.",
    badge: "Hatha • Vinyasa • Restoratif",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <circle cx="12" cy="4" r="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v2m0 0l-4 4m4-4l4 4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16c2-2 4-3 8-3s6 1 8 3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12v5m8-5v5" />
      </svg>
    ),
  },
  {
    title: "Pilates Eğitimi",
    description:
      "Mat ve reformer pilates ile core kaslarınızı güçlendirin, duruşunuzu düzeltin. Kişiye özel programlarla hedeflerinize ulaşın.",
    badge: "Mat • Reformer • Core",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <circle cx="12" cy="4" r="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 14h8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 10h12M9 10v8m6-8v8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 18h14" />
      </svg>
    ),
  },
  {
    title: "Özel Ders & Danışmanlık",
    description:
      "Birebir seanslarla tamamen size özel hazırlanmış programlar. Deneyimli eğitmenlerimizle hedeflerinize en hızlı şekilde ulaşın.",
    badge: "Birebir • Kişiye Özel",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.501 20.118a7.5 7.5 0 0114.998 0" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11l2 2 4-4" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p
            className="text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Hizmetler
          </p>
          <h2
            className="font-heading font-semibold tracking-[-0.02em]"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              color: "var(--color-text)",
            }}
          >
            Sunduğumuz Deneyimler
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group relative bg-white rounded-2xl border border-neutral-200 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[var(--color-accent)]`}
            >
              {/* Decorative top gradient bar */}
              <div
                className="h-1.5 w-full transition-all duration-300 group-hover:h-2"
                style={{
                  background: "linear-gradient(90deg, var(--color-accent), rgba(196,149,106,0.4))",
                }}
              />

              <div className="p-8 lg:p-10">
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(196,149,106,0.1)",
                    color: "var(--color-accent)",
                  }}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ color: "var(--color-text)" }}
                >
                  {service.title}
                </h3>

                {/* Badge */}
                <p
                  className="text-xs uppercase tracking-widest font-medium mb-5"
                  style={{ color: "var(--color-accent)" }}
                >
                  {service.badge}
                </p>

                {/* Description */}
                <p
                  className="text-[1rem] leading-[1.8]"
                  style={{ color: "#6B7280" }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <p className="text-[1rem] mb-6" style={{ color: "#6B7280" }}>
            Size en uygun programı birlikte belirleyelim.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full px-10 py-4 text-sm uppercase tracking-[0.15em] font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Randevu Alın
          </a>
        </div>
      </div>
    </section>
  );
}
