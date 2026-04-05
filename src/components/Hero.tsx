"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const timer = setTimeout(() => el.classList.add("hero-visible"), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* CSS geometric art background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large gradient mesh */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(196,149,106,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 30%, rgba(196,149,106,0.1) 0%, transparent 50%), radial-gradient(ellipse 50% 50% at 50% 80%, rgba(196,149,106,0.08) 0%, transparent 50%)",
          }}
        />

        {/* Floating circle 1 */}
        <div
          className="animate-float absolute rounded-full"
          style={{
            width: "400px",
            height: "400px",
            top: "10%",
            right: "-5%",
            border: "1px solid rgba(196,149,106,0.2)",
          }}
        />

        {/* Floating circle 2 */}
        <div
          className="animate-float-reverse absolute rounded-full"
          style={{
            width: "250px",
            height: "250px",
            bottom: "15%",
            left: "5%",
            background:
              "radial-gradient(circle, rgba(196,149,106,0.1) 0%, transparent 70%)",
          }}
        />

        {/* Rotating square */}
        <div
          className="animate-slow-spin absolute"
          style={{
            width: "300px",
            height: "300px",
            top: "20%",
            left: "15%",
            border: "1px solid rgba(196,149,106,0.08)",
            borderRadius: "4px",
          }}
        />

        {/* Accent dot */}
        <div
          className="animate-float absolute rounded-full"
          style={{
            width: "12px",
            height: "12px",
            top: "30%",
            right: "25%",
            backgroundColor: "var(--color-accent)",
            opacity: 0.6,
          }}
        />

        {/* Small circle accent */}
        <div
          className="animate-float-reverse absolute rounded-full"
          style={{
            width: "80px",
            height: "80px",
            bottom: "25%",
            right: "15%",
            border: "1px solid rgba(196,149,106,0.25)",
          }}
        />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Diagonal line */}
        <div
          className="absolute"
          style={{
            width: "1px",
            height: "60vh",
            top: "10%",
            left: "35%",
            background:
              "linear-gradient(to bottom, transparent, rgba(196,149,106,0.15), transparent)",
            transform: "rotate(15deg)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p
          className="hero-label text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-8 opacity-0 translate-y-4 transition-all duration-1000"
          style={{ color: "var(--color-accent)" }}
        >
          Yoga &bull; Pilates &bull; Yaşam
        </p>

        <h1
          className="hero-title font-heading font-bold text-white leading-[0.95] tracking-[-0.04em] opacity-0 translate-y-6 transition-all duration-1000 delay-200"
          style={{ fontSize: "clamp(2.75rem, 8vw, 5rem)" }}
        >
          FOR LIFE
          <br />
          <span style={{ color: "var(--color-accent)" }}>STUDIO</span>
        </h1>

        <p
          className="hero-subtitle mt-8 text-lg md:text-xl lg:text-[1.25rem] font-body font-normal leading-relaxed text-white/80 max-w-xl mx-auto opacity-0 translate-y-6 transition-all duration-1000 delay-500"
          style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
        >
          Beşiktaş&apos;ın kalbinde, bedeninizi ve zihninizi dönüştüren
          profesyonel yoga ve pilates deneyimi.
        </p>

        <div className="hero-cta mt-12 opacity-0 translate-y-6 transition-all duration-1000 delay-700">
          <a
            href="#services"
            className="inline-flex items-center rounded-full px-10 py-4 lg:px-14 lg:py-5 text-sm lg:text-base uppercase tracking-[0.15em] font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Keşfedin
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background:
            "linear-gradient(to top, var(--color-bg), transparent)",
        }}
      />

      <style jsx>{`
        .hero-visible .hero-label,
        .hero-visible .hero-title,
        .hero-visible .hero-subtitle,
        .hero-visible .hero-cta {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
