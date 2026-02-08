import { ArrowRight, Check, Rocket, Search, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL } from "@/lib/constants"

const tiers = [
  {
    icon: Rocket,
    name: "The Launchpad",
    tagline: "For the business that needs to exist.",
    promise: "Look professional instantly.",
    features: [
      "High-converting marketing landing page",
      "Basic brand guidelines (colors, fonts, logo usage)",
      "Copywriting focused on conversion",
      "Mobile responsiveness check",
    ],
    highlight: false,
  },
  {
    icon: Search,
    name: "The Growth Engine",
    tagline: "For the business that needs to be found.",
    promise: "Turn traffic into revenue.",
    features: [
      "Everything in The Launchpad",
      "Technical SEO audit & keyword optimization",
      "Google Ads / Social Ads setup & management",
      "Analytics dashboard setup (GA4)",
      "Content strategy & recommendations",
    ],
    highlight: true,
  },
  {
    icon: Layers,
    name: "The Architecture",
    tagline: "For the business that needs to operate.",
    promise: "Secure, scalable, and ready for users.",
    features: [
      "Full-stack web application (React / Next.js)",
      "User authentication (logins & sign-ups)",
      "Database integration & security protocols",
      "Payment gateway integration (Stripe / PayPal)",
      "The Finisher -- fixing AI-generated codebases",
    ],
    highlight: false,
  },
]

export function Services() {
  return (
    <section id="services" className="bg-primary py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <div className="max-w-xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-secondary">
            Services
          </p>
          <div className="my-5 h-px w-12 bg-white/15" aria-hidden="true" />
          <h2 className="font-display text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
            A service for every stage of growth
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-foreground/60 text-pretty">
            We structure our services to meet you where you are, moving you from
            visibility to functionality.
          </p>
        </div>

        {/* Tier cards */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`group relative flex flex-col p-8 transition-all duration-500 hover:shadow-xl lg:p-10 ${
                tier.highlight
                  ? "bg-white text-foreground"
                  : "border border-white/10 bg-white/5 text-primary-foreground"
              }`}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-secondary" />
              )}

              {/* Icon */}
              <div
                className={`flex h-12 w-12 items-center justify-center ${
                  tier.highlight
                    ? "border border-secondary/20 bg-secondary/5"
                    : "border border-white/10 bg-white/5"
                }`}
              >
                <tier.icon
                  className={`h-5 w-5 ${
                    tier.highlight ? "text-secondary" : "text-secondary"
                  }`}
                />
              </div>

              {/* Content */}
              <h3 className="mt-6 font-display text-2xl font-bold">
                {tier.name}
              </h3>
              <p
                className={`mt-1 text-sm italic ${
                  tier.highlight ? "text-muted-foreground" : "text-primary-foreground/50"
                }`}
              >
                {tier.tagline}
              </p>

              {/* Promise */}
              <div
                className={`mt-6 border-l-2 pl-4 ${
                  tier.highlight
                    ? "border-accent text-accent"
                    : "border-secondary/50 text-secondary"
                }`}
              >
                <p className="text-sm font-semibold">{tier.promise}</p>
              </div>

              {/* Features */}
              <ul className="mt-8 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        tier.highlight ? "text-secondary" : "text-secondary/70"
                      }`}
                    />
                    <span
                      className={`text-sm leading-relaxed ${
                        tier.highlight
                          ? "text-muted-foreground"
                          : "text-primary-foreground/60"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-10">
                <Button
                  asChild
                  className={`w-full rounded-none py-6 text-[13px] font-medium uppercase tracking-[0.1em] ${
                    tier.highlight
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : "bg-white text-foreground hover:bg-white/90"
                  }`}
                >
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
