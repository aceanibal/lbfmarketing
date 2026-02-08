import Image from "next/image"
import { Lightbulb, TrendingUp, ArrowRight } from "lucide-react"
import { CALENDLY_URL } from "@/lib/constants"

const audiences = [
  {
    icon: Lightbulb,
    number: "01",
    title: "The Stuck Visionary",
    subtitle: "Founders & Creators",
    pain: "I have 80% of a website, but the login doesn't work and I don't know how to host it.",
    description:
      "You used AI or low-code tools to start your project but hit a technical wall. You need a Finisher -- someone to take the baton and cross the finish line.",
    tags: ["AI-Generated Code", "Incomplete Builds", "Launch-Ready"],
  },
  {
    icon: TrendingUp,
    number: "02",
    title: "The Scaling SMB",
    subtitle: "Local & Service Businesses",
    pain: "I'm doing everything on spreadsheets and my website looks like it's from 2010.",
    description:
      "Your business is growing but your digital presence isn't keeping up. You need modernization, automation, and visibility to convert traffic into revenue.",
    tags: ["Modernization", "SEO & SEM", "Automation"],
  },
]

export function WhoWeHelp() {
  return (
    <section className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top: image + intro side by side */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/workspace.jpg"
              alt="Modern workspace with laptop and design tools"
              fill
              className="object-cover"
            />
            {/* Teal accent bar */}
            <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-secondary" aria-hidden="true" />
          </div>

          {/* Intro text */}
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-secondary">
              Who We Help
            </p>
            <div className="my-5 h-px w-12 bg-border" aria-hidden="true" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Two problems.
              <br />
              One partner.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              Whether you're a founder with an unfinished MVP or a business stuck
              in manual mode, we meet you where you are.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="group relative overflow-hidden border border-border bg-card p-10 transition-all duration-500 hover:border-secondary/30 hover:shadow-lg lg:p-12"
            >
              {/* Number watermark */}
              <span className="absolute -top-4 right-6 font-display text-[120px] font-bold leading-none text-muted/60 select-none" aria-hidden="true">
                {audience.number}
              </span>

              <div className="relative">
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center border border-secondary/20 bg-secondary/5">
                  <audience.icon className="h-5 w-5 text-secondary" />
                </div>

                {/* Content */}
                <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.15em] text-secondary">
                  {audience.subtitle}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-card-foreground">
                  {audience.title}
                </h3>

                {/* Pain point quote */}
                <blockquote className="mt-6 border-l-2 border-accent/50 pl-5 text-[15px] italic leading-relaxed text-muted-foreground">
                  &ldquo;{audience.pain}&rdquo;
                </blockquote>

                <p className="mt-5 leading-relaxed text-muted-foreground">
                  {audience.description}
                </p>

                {/* Tags */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {audience.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-border bg-muted/50 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA link */}
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.1em] text-foreground transition-colors hover:text-secondary"
                >
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
