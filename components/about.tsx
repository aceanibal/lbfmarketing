import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { LINKEDIN_URL } from "@/lib/constants"

export function About() {
  return (
    <section id="about" className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left -- portrait image */}
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/ai-anibal.jpg"
                alt="Anibal, Founder of LBF Consulting"
                fill
                className="object-cover"
              />
            </div>
            {/* Offset accent frame */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full border border-secondary/20" aria-hidden="true" />
          </div>

          {/* Right -- bio */}
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-secondary">
              About
            </p>
            <div className="my-5 h-px w-12 bg-border" aria-hidden="true" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              The person
              <br />
              behind LBF
            </h2>

            <div className="mt-8">
              <h3 className="font-display text-2xl font-bold text-foreground">
                Anibal
              </h3>
              <p className="mt-1 text-[13px] font-medium uppercase tracking-[0.15em] text-secondary">
                Founder, Computer Engineer & Software Engineer
              </p>
            </div>

            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-muted-foreground">
              <p>
                Anibal is a Computer Engineer and Software Engineer with a
                focus on turning complex technical challenges into simple,
                reliable solutions.
              </p>
              <p>
                He founded LBF Consulting to bridge the gap between
                &ldquo;almost built&rdquo; and &ldquo;ready for
                business&rdquo; -- helping founders and small businesses ship
                production-ready software and modernize their digital
                presence.
              </p>
              <p>
                LBF stands for{" "}
                <strong className="text-foreground">Live by Faith</strong> -- a
                reminder that every great business starts with believing in
                what you're building.
              </p>
            </div>

            <div className="mt-10 border-t border-border pt-8">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.1em] text-foreground transition-colors hover:text-secondary"
              >
                Connect on LinkedIn
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
