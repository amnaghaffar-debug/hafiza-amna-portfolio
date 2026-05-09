"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:hafizaamnaghaffar@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-site mx-auto">
        <span className="font-mono text-xs tracking-widest2 uppercase text-steel block mb-4">
          06 / Contact
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight mb-4">
          Let&apos;s Work Together
        </h2>
        <p className="font-body text-base text-graphite mb-16 max-w-lg">
          Ready to grow your organic traffic and rankings? Reach out and let&apos;s discuss how I can help your business.
        </p>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact info */}
          <div className="space-y-10">
            {[
              {
                label: "Email",
                value: "hafizaamnaghaffar@gmail.com",
                href: "mailto:hafizaamnaghaffar@gmail.com",
              },
              {
                label: "Phone",
                value: "03129670844",
                href: "tel:+923129670844",
              },
              {
                label: "LinkedIn",
                value: "hafiza-amna-ghaffar",
                href: "https://www.linkedin.com/in/hafiza-amna-ghaffar/",
              },
            ].map((item) => (
              <div key={item.label} className="border-b border-ash pb-8">
                <p className="font-mono text-xs text-steel uppercase tracking-widest mb-2">
                  {item.label}
                </p>
                <a
                  href={item.href}
                  target={item.label === "LinkedIn" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="font-body text-base text-ink link-underline hover:text-graphite transition-colors"
                >
                  {item.value}
                </a>
              </div>
            ))}

            <p className="font-body text-sm text-steel">
              Available for freelance projects, consulting, and long-term SEO retainers.
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            {sent ? (
              <div className="border border-ink p-8 text-center">
                <p className="font-display text-xl font-semibold text-ink mb-2">Thank you!</p>
                <p className="font-body text-sm text-graphite">Your email client should have opened. I&apos;ll get back to you shortly.</p>
              </div>
            ) : (
              <>
                <div>
                  <label className="font-mono text-xs text-steel uppercase tracking-wider block mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border border-ash bg-paper px-4 py-3 font-body text-sm text-ink placeholder:text-steel focus:outline-none focus:border-ink transition-colors"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-steel uppercase tracking-wider block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border border-ash bg-paper px-4 py-3 font-body text-sm text-ink placeholder:text-steel focus:outline-none focus:border-ink transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-steel uppercase tracking-wider block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full border border-ash bg-paper px-4 py-3 font-body text-sm text-ink placeholder:text-steel focus:outline-none focus:border-ink transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-ink text-paper font-body text-sm py-4 hover:bg-graphite transition-colors"
                >
                  Send Message
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
