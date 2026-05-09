const metrics = [
  {
    project: "VirtueNetz.com",
    stats: [
      { label: "AI Visibility Score", value: "14" },
      { label: "AI Mentions", value: "6" },
      { label: "Cited Pages", value: "70" },
      { label: "AI Citations Achieved", value: "38" },
    ],
    highlight: "Ranked across ChatGPT, Perplexity & Google AI Overviews",
  },
  {
    project: "Indus Robe",
    stats: [
      { label: "Organic Traffic", value: "↑" },
      { label: "Daily Sales", value: "↑" },
      { label: "Keyword Rankings", value: "↑" },
      { label: "CTR", value: "↑" },
    ],
    highlight: "Consistent boost in organic sales and daily traffic",
  },
  {
    project: "ASM Pest Control (Canada)",
    stats: [
      { label: "Cities Ranked", value: "Multi" },
      { label: "Local Citations", value: "Built" },
      { label: "Backlinks", value: "Niche" },
      { label: "Visibility", value: "↑" },
    ],
    highlight: "Improved local search presence across multiple Canadian cities",
  },
  {
    project: "NovaFloor & Decorio (Dubai)",
    stats: [
      { label: "Pages Ranked", value: "Multi" },
      { label: "GEO Optimized", value: "✓" },
      { label: "AI Optimized", value: "✓" },
      { label: "Regional Traffic", value: "↑" },
    ],
    highlight: "Top positions for high-value flooring & decor keywords in Dubai",
  },
];

export default function Results() {
  return (
    <section id="results" className="py-28 px-6">
      <div className="max-w-site mx-auto">
        <span className="font-mono text-xs tracking-widest2 uppercase text-steel block mb-4">
          04 / Results
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight">
            Measurable Outcomes
          </h2>
          <p className="font-body text-sm text-graphite max-w-xs">
            Every engagement is tracked, measured, and optimized for tangible results.
          </p>
        </div>

        {/* Featured metric */}
        <div className="border border-ink p-10 mb-px grid md:grid-cols-3 gap-8 bg-ink text-paper">
          <div className="md:col-span-1">
            <p className="font-mono text-xs text-steel uppercase tracking-wider mb-3">Flagship Result</p>
            <h3 className="font-display text-2xl font-semibold mb-2">VirtueNetz.com</h3>
            <p className="font-body text-sm text-ash leading-relaxed">
              Achieved 38 citations across major AI platforms — one of the hardest metrics to move in modern SEO.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { num: "38", label: "AI Citations" },
              { num: "14", label: "AI Visibility" },
              { num: "70", label: "Cited Pages" },
              { num: "6", label: "AI Mentions" },
            ].map((s) => (
              <div key={s.label} className="border-l border-graphite pl-4">
                <div className="font-display text-4xl font-semibold text-paper mb-1">{s.num}</div>
                <div className="font-mono text-xs text-steel uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Other results */}
        <div className="grid sm:grid-cols-3 gap-px bg-ash">
          {[
            {
              project: "Indus Robe",
              type: "E-Commerce",
              result: "Organic sales and daily traffic significantly boosted through full on-page SEO implementation.",
            },
            {
              project: "ASM Pest Control",
              type: "Local SEO · Canada",
              result: "Local search visibility improved across multiple Canadian cities via citations, backlinks, and content clusters.",
            },
            {
              project: "Engineering Maps",
              type: "International · Germany",
              result: "Improved organic rankings for engineering and mapping keywords with targeted content and topic clusters.",
            },
          ].map((r) => (
            <div key={r.project} className="bg-paper p-8">
              <p className="font-mono text-xs text-steel uppercase tracking-wider mb-2">{r.type}</p>
              <h4 className="font-display text-xl font-semibold text-ink mb-3">{r.project}</h4>
              <p className="font-body text-sm text-graphite leading-relaxed">{r.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
