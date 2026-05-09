const reviews = [
  {
    name: "Client — Indus Robe",
    role: "E-Commerce Store Owner · Pakistan",
    review:
      "Amna handled our complete SEO and the results were outstanding. Our organic traffic and daily sales saw a consistent boost after her optimization work. Highly professional and detail-oriented.",
    rating: 5,
  },
  {
    name: "Client — VirtueNetz",
    role: "SaaS & IT Company · Pakistan",
    review:
      "We worked with Amna across both our SaaS and IT services websites. She achieved 38 AI citations and improved our AI visibility score significantly. Her knowledge of modern GEO and AI SEO is exceptional.",
    rating: 5,
  },
  {
    name: "Client — Skillsrator",
    role: "Education Platform · Pakistan",
    review:
      "Amna's SEO strategy helped us rank for our target course keywords and improved our SERP appearance dramatically. The student lead generation improved considerably after her work.",
    rating: 5,
  },
  {
    name: "Client — ASM Pest Control",
    role: "Local Service Business · Canada",
    review:
      "We needed local SEO across multiple cities in Canada. Amna delivered high-quality niche backlinks, managed our citations, and improved our visibility across every target city. Great communicator and very reliable.",
    rating: 5,
  },
  {
    name: "Client — NovaFloor & Decorio",
    role: "Interior Industry · Dubai, UAE",
    review:
      "Amna provided end-to-end SEO for both our Dubai businesses. Her GEO optimization and AI-driven techniques placed us at the top of competitive flooring and decor keywords. Highly recommended.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-28 px-6 bg-smoke">
      <div className="max-w-site mx-auto">
        <span className="font-mono text-xs tracking-widest2 uppercase text-steel block mb-4">
          05 / Reviews
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight">
            Client Feedback
          </h2>
          <p className="font-body text-sm text-graphite max-w-xs">
            Trusted by clients across Pakistan, Canada, Germany and UAE.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ash">
          {reviews.map((r, i) => (
            <div
              key={i}
              className={`bg-paper p-8 flex flex-col gap-6 ${
                i === 0 ? "lg:col-span-2 md:col-span-2" : ""
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <svg key={j} className="w-3.5 h-3.5 fill-ink" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Review */}
              <p className="font-body text-sm text-graphite leading-relaxed flex-1">
                &ldquo;{r.review}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-ash pt-5">
                <p className="font-body text-sm font-medium text-ink">{r.name}</p>
                <p className="font-mono text-xs text-steel mt-0.5">{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
