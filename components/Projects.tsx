const projects = [
  {
    number: "01",
    name: "Indus Robe",
    type: "E-Commerce Store",
    location: "Pakistan",
    description:
      "Handled complete SEO for this e-commerce fashion store — keyword research, meta optimization, site structure improvement, and on-page SEO across all product and category pages.",
    services: ["On-Page SEO", "Keyword Research", "Internal Linking", "Analytics"],
    result: "Boost in organic sales and daily traffic",
  },
  {
    number: "02",
    name: "VirtueNetz.com",
    type: "SaaS Company",
    location: "Pakistan",
    description:
      "Focused on AI-based SaaS landing pages with keyword mapping, page-level optimization, and content strategy. Achieved 38 citations across major AI platforms including ChatGPT and Google AI Overviews.",
    services: ["AI SEO", "Landing Pages", "Keyword Mapping", "GEO Optimization"],
    result: "38 AI citations · 14 AI Visibility · 70 Cited Pages",
  },
  {
    number: "03",
    name: "VirtueNetz.pk",
    type: "IT Services Company",
    location: "Pakistan",
    description:
      "Managed SEO for web and app development services. Designed SEO-friendly landing pages, created topic clusters, improved page speed, and built interlinking strategies.",
    services: ["Service Page SEO", "Topic Clusters", "Page Speed", "Blog SEO"],
    result: "Higher keyword rankings in IT industry niche",
  },
  {
    number: "04",
    name: "Skillsrator",
    type: "Education Platform",
    location: "Pakistan",
    description:
      "Optimized the platform for eCommerce course keywords, built local SEO plans, enhanced meta data, schema, and site structure to improve SERP appearance and student lead generation.",
    services: ["On-Page SEO", "Schema Markup", "Local SEO", "CTR Optimization"],
    result: "Improved SERP appearance and student leads",
  },
  {
    number: "05",
    name: "ASM Pest Control",
    type: "Local Service Business",
    location: "Canada",
    description:
      "Delivered off-page SEO through niche-relevant backlinks, created topic clusters, wrote SEO-optimized content, and managed local citations for multiple Canadian cities.",
    services: ["Off-Page SEO", "Link Building", "Local Citations", "Content Writing"],
    result: "Improved local visibility across multiple cities",
  },
  {
    number: "06",
    name: "Engineering Maps",
    type: "Engineering Services",
    location: "Germany",
    description:
      "Created SEO-optimized content for service and informational pages, developed topic clusters, and optimized page structure for engineering and mapping industry keywords.",
    services: ["Content Writing", "On-Page SEO", "Topic Clusters", "Meta Tags"],
    result: "Improved organic rankings and user engagement",
  },
  {
    number: "07",
    name: "NovaFloor",
    type: "Flooring Industry",
    location: "Dubai, UAE",
    description:
      "Provided full SEO services including comprehensive on-page and off-page SEO, GEO optimization for regional traffic, and AI-driven optimization to boost content relevance.",
    services: ["Full SEO", "GEO Optimization", "AI Optimization", "Off-Page SEO"],
    result: "Ranked multiple pages for high-value flooring keywords",
  },
  {
    number: "08",
    name: "Decorio",
    type: "Interior Decor",
    location: "Dubai, UAE",
    description:
      "End-to-end SEO with advanced AI-driven optimization and GEO-targeted strategies. Executed AI-powered content and keyword optimization to maximize search performance.",
    services: ["AI-Powered SEO", "GEO SEO", "Content Optimization", "Local SEO"],
    result: "Strengthened local visibility and organic traffic growth",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-smoke">
      <div className="max-w-site mx-auto">
        <span className="font-mono text-xs tracking-widest2 uppercase text-steel block mb-4">
          03 / Projects
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight">
            Client Work
          </h2>
          <p className="font-body text-sm text-graphite max-w-xs">
            7 projects across Pakistan, Canada, Germany, and UAE — each with measurable outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-ash">
          {projects.map((p) => (
            <div
              key={p.number}
              className="bg-paper p-8 group hover:bg-ink transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-mono text-xs text-steel group-hover:text-graphite">
                  {p.number}
                </span>
                <span className="font-mono text-xs text-steel group-hover:text-graphite">
                  {p.location}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-ink group-hover:text-paper mb-1">
                {p.name}
              </h3>
              <p className="font-mono text-xs text-graphite group-hover:text-steel uppercase tracking-wider mb-4">
                {p.type}
              </p>

              <p className="font-body text-sm text-graphite group-hover:text-ash leading-relaxed mb-6">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {p.services.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs border border-ash group-hover:border-graphite text-steel group-hover:text-ash px-2.5 py-1"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="border-t border-ash group-hover:border-graphite pt-4">
                <p className="font-body text-xs text-steel group-hover:text-ash">
                  <span className="text-ink group-hover:text-paper font-medium">Result: </span>
                  {p.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
