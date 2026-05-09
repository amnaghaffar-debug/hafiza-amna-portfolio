export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center pt-16 px-6"
    >
      <div className="max-w-site mx-auto w-full">
        {/* Tag line */}
        <div className="animate-fade-up flex items-center gap-3 mb-10">
          <span className="block w-8 h-px bg-ink" />
          <span className="font-mono text-xs tracking-widest2 uppercase text-graphite">
            SEO Specialist
          </span>
        </div>

        {/* Name */}
        <h1 className="animate-fade-up-delay-1 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tight text-ink mb-6">
          Hafiza<br />
          <span className="text-graphite">Amna</span><br />
          Ghaffar
        </h1>

        {/* Intro */}
        <p className="animate-fade-up-delay-2 font-body text-base md:text-lg text-graphite max-w-xl leading-relaxed mb-12">
          I help businesses rank higher, attract organic traffic, and grow through
          data-driven SEO — from technical audits to AI-driven optimization and
          GEO-targeted strategies.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up-delay-3 flex flex-wrap gap-4 mb-20">
          <a
            href="#projects"
            className="font-body text-sm bg-ink text-paper px-7 py-3.5 hover:bg-graphite transition-colors"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="font-body text-sm border border-ink text-ink px-7 py-3.5 hover:bg-ink hover:text-paper transition-colors"
          >
            Get In Touch
          </a>
        </div>

        {/* Stats */}
        <div className="animate-fade-up-delay-4 grid grid-cols-2 sm:grid-cols-4 gap-0 border-t border-ash pt-10">
          {[
            { num: "7+", label: "Projects Delivered" },
            { num: "38", label: "AI Platform Citations" },
            { num: "3", label: "Countries Served" },
            { num: "100%", label: "Client Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="pr-8 pb-6">
              <div className="font-display text-3xl font-semibold text-ink mb-1">{s.num}</div>
              <div className="font-body text-xs text-steel uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
