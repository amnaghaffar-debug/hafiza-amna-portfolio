export default function About() {
  return (
    <section id="about" className="py-28 px-6 bg-smoke">
      <div className="max-w-site mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="font-mono text-xs tracking-widest2 uppercase text-steel block mb-4">
              01 / About
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight mb-6">
              Driving Organic Growth Through Strategic SEO
            </h2>
          </div>

          {/* Right */}
          <div className="space-y-5">
            <p className="font-body text-base text-graphite leading-relaxed">
              I am Hafiza Amna Ghaffar, an SEO specialist focused on building
              sustainable organic growth for businesses across e-commerce, SaaS,
              education, local services, and international markets.
            </p>
            <p className="font-body text-base text-graphite leading-relaxed">
              My approach combines deep technical SEO, content strategy, and modern
              AI-driven optimization techniques — including GEO optimization for
              AI search platforms like ChatGPT and Google AI Overviews — to deliver
              measurable results that last.
            </p>
            <p className="font-body text-base text-graphite leading-relaxed">
              I have worked with clients in Pakistan, Canada, Germany, and Dubai,
              helping them rank higher, generate qualified leads, and grow their
              online presence in competitive markets.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              {[
                { label: "Location", value: "Pakistan (Remote)" },
                { label: "Email", value: "hafizaamnaghaffar@gmail.com" },
                { label: "Phone", value: "03129670844" },
                { label: "LinkedIn", value: "hafiza-amna-ghaffar" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-xs text-steel uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="font-body text-sm text-ink">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
