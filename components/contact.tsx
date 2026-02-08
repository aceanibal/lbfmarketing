import Image from "next/image"
import { ArrowRight, Calendar, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL, CONTACT_EMAIL } from "@/lib/constants"

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-primary py-28 md:py-36">
      {/* Background image with overlay */}
      <Image
        src="/images/meeting.jpg"
        alt=""
        fill
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-primary/80" aria-hidden="true" />

      {/* Subtle grain */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left side */}
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-secondary">
              Get In Touch
            </p>
            <div className="my-5 h-px w-12 bg-white/15" aria-hidden="true" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
              Ready to finish
              <br />
              what you started?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-primary-foreground/60 text-pretty">
              Book a free 15-minute discovery call. No commitment,
              no jargon -- just an honest conversation about what you need.
            </p>
          </div>

          {/* Right side -- action cards */}
          <div className="space-y-4">
            {/* Calendly card */}
            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:bg-white/10">
              <div className="flex items-start gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/30 bg-accent/10">
                  <Calendar className="h-5 w-5 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-primary-foreground">
                    Book a Call
                  </h3>
                  <p className="mt-1 text-sm text-primary-foreground/50">
                    15 minutes. Free. No strings attached.
                  </p>
                  <div className="mt-5">
                    <Button
                      asChild
                      className="rounded-none bg-white px-8 py-5 text-[13px] font-medium uppercase tracking-[0.1em] text-foreground hover:bg-white/90"
                    >
                      <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                        Schedule Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Email card */}
            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:bg-white/10">
              <div className="flex items-start gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-secondary/30 bg-secondary/10">
                  <Mail className="h-5 w-5 text-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-primary-foreground">
                    Send an Email
                  </h3>
                  <p className="mt-1 text-sm text-primary-foreground/50">
                    Prefer writing? Drop us a line anytime.
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.1em] text-primary-foreground transition-colors hover:text-secondary"
                  >
                    {CONTACT_EMAIL}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
