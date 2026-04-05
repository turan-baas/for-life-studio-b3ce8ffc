"use client";

const reviews = [
  {
    text: "FOR LIFE STUDIO'ya başladığımdan beri hayatım değişti. Eğitmenler inanılmaz ilgili ve profesyonel. Pilates dersleri sayesinde yıllardır çektiğim bel ağrılarından kurtuldum.",
    name: "Ayşe Karagöz",
    label: "Google Yorumu",
  },
  {
    text: "Beşiktaş'ta böyle kaliteli bir stüdyo bulmak harika. Yoga seansları sonrası kendimi yeniden doğmuş gibi hissediyorum. Huzurlu ortamı ve samimi ekibi ile vazgeçilmezim oldu.",
    name: "Mehmet Yılmaz",
    label: "Google Yorumu",
  },
  {
    text: "Özel ders programı tam ihtiyacım olan şeydi. Eğitmenim benim için kişisel bir plan hazırladı ve sonuçları çok kısa sürede görmeye başladım. Kesinlikle tavsiye ederim.",
    name: "Elif Demir",
    label: "Google Yorumu",
  },
];

function StarIcon({ filled = true }: { filled?: boolean }) {
  return filled ? (
    <svg className="w-4 h-4" fill="var(--color-accent)" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p
            className="text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Yorumlar
          </p>
          <div className="flex items-center justify-center gap-4 mb-4">
            <span
              className="font-heading font-bold"
              style={{
                fontSize: "clamp(3.5rem, 6vw, 6rem)",
                color: "var(--color-accent)",
                lineHeight: 1,
              }}
            >
              4
            </span>
            <span className="text-[0.8rem] font-medium" style={{ color: "var(--color-text-muted)" }}>/5</span>
          </div>
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(4)].map((_, i) => (
              <StarIcon key={i} filled />
            ))}
            <StarIcon filled={false} />
          </div>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            Google Değerlendirmesi
          </p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 lg:p-10 relative`}
            >
              {/* Quote mark */}
              <svg
                className="absolute top-6 left-8 w-10 h-10 opacity-15"
                fill="var(--color-accent)"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
              </svg>

              {/* Text */}
              <p
                className="italic text-[1rem] leading-[1.8] mb-8 pt-8"
                style={{ color: "#6B7280" }}
              >
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Reviewer */}
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "var(--color-text)" }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {review.label}
                  </p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <StarIcon key={j} filled />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
