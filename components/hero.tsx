import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL } from "@/lib/constants"

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0c1425]/75" aria-hidden="true" />

      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-white/50">
            Full-Stack Consulting
          </p>

          {/* Divider */}
          <div className="my-6 h-px w-16 bg-white/20" aria-hidden="true" />

          {/* Headline */}
          <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl text-balance">
            {"We Don't"}
            <br />
            {"Just Build."}
            <br />
            <span className="text-secondary">We Finish.</span>
          </h1>

          {/* Subhead */}
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/60 text-pretty">
            The human touch your AI code needs. We bridge the gap between
            &ldquo;almost built&rdquo; and &ldquo;ready for business.&rdquo;
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="rounded-none bg-white px-10 py-6 text-[13px] font-medium uppercase tracking-[0.1em] text-foreground hover:bg-white/90"
            >
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Book a Discovery Call
                <ArrowRight className="ml-3 h-4 w-4" />
              </a>
            </Button>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.1em] text-white/50 transition-colors hover:text-white"
            >
              Explore Services
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-black/30 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-6 lg:px-10">
          {[
            { value: "100%", label: "Production-Ready" },
            { value: "3 Tiers", label: "Service Levels" },
            { value: "15 min", label: "Free Discovery" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 py-5 sm:py-6">
              <span className="font-display text-lg font-bold text-white sm:text-xl">
                {stat.value}
              </span>
              <span className="text-[11px] uppercase tracking-[0.15em] text-white/40 sm:text-xs">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
