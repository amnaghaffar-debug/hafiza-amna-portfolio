const skillGroups = [
  {
    category: "On-Page SEO",
    skills: [
      "Keyword Research",
      "Meta Optimization",
      "Heading Structure",
      "Schema Markup",
      "Internal Linking",
      "Content Optimization",
    ],
  },
  {
    category: "Off-Page SEO",
    skills: [
      "Link Building",
      "Niche Backlinks",
      "Local Citations",
      "Business Listings",
      "Topical Authority",
      "Domain Authority",
    ],
  },
  {
    category: "Technical SEO",
    skills: [
      "Site Audit",
      "Page Speed",
      "Core Web Vitals",
      "Crawl Optimization",
      "XML Sitemaps",
      "Robots.txt",
    ],
  },
  {
    category: "AI & GEO SEO",
    skills: [
      "AI Visibility",
      "GEO Optimization",
      "ChatGPT Citations",
      "Google AI Overviews",
      "Generative Engine",
      "AI Content Strategy",
    ],
  },
  {
    category: "Tools & Analytics",
    skills: [
      "Google Search Console",
      "Google Analytics",
      "Ahrefs",
      "SEMrush",
      "Screaming Frog",
      "Moz",
    ],
  },
  {
    category: "Content Strategy",
    skills: [
      "Topic Clusters",
      "Blog Optimization",
      "Landing Pages",
      "SEO Copywriting",
      "CTR Optimization",
      "SERP Analysis",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-site mx-auto">
        <span className="font-mono text-xs tracking-widest2 uppercase text-steel block mb-4">
          02 / Skills
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight">
            What I Specialise In
          </h2>
          <p className="font-body text-sm text-graphite max-w-xs">
            A full stack of SEO capabilities — from technical foundations to cutting-edge AI optimization.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ash">
          {skillGroups.map((group) => (
            <div key={group.category} className="bg-paper p-8">
              <h3 className="font-body text-xs font-medium tracking-widest uppercase text-steel mb-5 pb-5 border-b border-ash">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-body text-xs bg-smoke text-graphite border border-ash px-3 py-1.5 hover:bg-ink hover:text-paper hover:border-ink transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
