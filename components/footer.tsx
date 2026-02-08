import { CONTACT_EMAIL, CALENDLY_URL, LINKEDIN_URL } from "@/lib/constants"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#home">
              <span className="font-display text-2xl font-bold tracking-tight text-foreground">
                LBF
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              We bridge the gap between &ldquo;almost built&rdquo; and
              &ldquo;ready for business.&rdquo; Full-stack development, SEO,
              and digital modernization.
            </p>
            <p className="mt-6 text-[13px] italic text-muted-foreground/70">
              Turn your idea into a business.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[12px] font-medium uppercase tracking-[0.2em] text-foreground">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "Process", href: "#process" },
                { label: "About", href: "#about" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[12px] font-medium uppercase tracking-[0.2em] text-foreground">
              Contact
            </h4>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Book a Discovery Call
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-border pt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-[12px] uppercase tracking-[0.15em] text-muted-foreground">
            {`\u00A9 ${currentYear} LBF Consulting`}
          </p>
          <p className="text-[12px] uppercase tracking-[0.15em] text-muted-foreground">
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
