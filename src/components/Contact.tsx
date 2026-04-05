"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" className="py-28 lg:py-36" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p
            className="text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            İletişim
          </p>
          <h2
            className="font-heading font-semibold tracking-[-0.02em]"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              color: "var(--color-text)",
            }}
          >
            Bize Ulaşın
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Contact info + form */}
          <div className="reveal">
            {/* Info */}
            <div className="space-y-6 mb-12">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(196,149,106,0.1)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Telefon</p>
                  <a
                    href="tel:+905340864699"
                    className="text-[1.125rem] font-medium transition-colors duration-200 hover:opacity-70"
                    style={{ color: "var(--color-text)" }}
                  >
                    +90 534 086 46 99
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(196,149,106,0.1)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Adres</p>
                  <p className="text-[1.125rem]" style={{ color: "var(--color-text)" }}>
                    Dikilitaş, Yenigelin Sk No:20/A,
                    <br />
                    34349 Beşiktaş/İstanbul
                  </p>
                </div>
              </div>

              {/* Google Maps */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dikilitaş+Yenigelin+Sk+No:20/A+34349+Beşiktaş+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "#fff",
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                </svg>
                Google Maps&apos;te Aç
              </a>
            </div>

            {/* Form */}
            <form
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <input
                  type="text"
                  placeholder="Adınız"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-3.5 text-[1rem] outline-none transition-all duration-200 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
                  style={{ color: "var(--color-text)" }}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="E-posta Adresiniz"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-3.5 text-[1rem] outline-none transition-all duration-200 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
                  style={{ color: "var(--color-text)" }}
                />
              </div>
              <div>
                <textarea
                  placeholder="Mesajınız"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-3.5 text-[1rem] outline-none transition-all duration-200 resize-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
                  style={{ color: "var(--color-text)" }}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl py-4 text-sm uppercase tracking-[0.15em] font-medium text-white transition-all duration-300 hover:brightness-110 hover:shadow-lg"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right — Map placeholder */}
          <div className="reveal reveal-delay-1">
            <div
              className="relative w-full h-full min-h-[500px] rounded-2xl overflow-hidden"
              style={{
                backgroundColor: "var(--color-primary)",
                border: "2px solid rgba(196,149,106,0.3)",
              }}
            >
              {/* Decorative map illustration */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(196,149,106,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(196,149,106,0.3) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
              </div>

              {/* Center pin */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center animate-float"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div
                    className="w-3 h-3 rounded-full mt-1 opacity-30"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  />
                </div>
              </div>

              {/* Road lines */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute top-1/2 left-0 right-0 h-[2px]"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute top-0 bottom-0 left-1/2 w-[2px]"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute top-[30%] left-0 right-0 h-[1px]"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute top-0 bottom-0 left-[30%] w-[1px]"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
              </div>

              {/* Bottom overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
                style={{
                  background: "linear-gradient(to top, rgba(45,45,45,0.95), transparent)",
                }}
              >
                <p className="font-heading text-white text-lg">FOR LIFE STUDIO</p>
                <p className="text-white/60 text-sm mt-1">
                  Dikilitaş, Yenigelin Sk No:20/A, Beşiktaş
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
