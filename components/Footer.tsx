export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ash py-10 px-6">
      <div className="max-w-site mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-steel">
          © {year} Hafiza Amna Ghaffar. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="mailto:hafizaamnaghaffar@gmail.com"
            className="font-mono text-xs text-steel hover:text-ink transition-colors"
          >
            Email
          </a>
          <a
            href="tel:+923129670844"
            className="font-mono text-xs text-steel hover:text-ink transition-colors"
          >
            Phone
          </a>
          <a
            href="https://www.linkedin.com/in/hafiza-amna-ghaffar/"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-steel hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
