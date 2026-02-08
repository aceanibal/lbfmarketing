import Image from "next/image"
import { MessageSquare, FileSearch, Code2, Rocket } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Discovery Call",
    description:
      "A free 15-minute call where we learn about your project, goals, and pain points. No jargon -- just honest conversation.",
  },
  {
    icon: FileSearch,
    step: "02",
    title: "Audit & Proposal",
    description:
      "We review what you have (code, site, processes) and deliver a clear plan with a fixed scope, timeline, and price.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Build & Ship",
    description:
      "We get to work -- writing production-ready code, optimizing your SEO, or modernizing your digital presence.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & Support",
    description:
      "We deploy, test, and hand off. You get a fully working product with documentation and optional ongoing support.",
  },
]

export function Process() {
  return (
    <section id="process" className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header row with blueprint image */}
        <div className="grid items-end gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-secondary">
              How It Works
            </p>
            <div className="my-5 h-px w-12 bg-border" aria-hidden="true" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              From idea to launch
              <br />
              in four steps
            </h2>
          </div>
          <div className="relative hidden aspect-[16/9] overflow-hidden lg:col-span-2 lg:block">
            <Image
              src="/images/blueprint.jpg"
              alt="Technical blueprints and planning diagrams"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 right-0 h-1 w-1/3 bg-accent" aria-hidden="true" />
          </div>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div key={item.step} className="group relative bg-background p-8 lg:p-10">
              {/* Step number */}
              <span className="font-display text-[52px] font-bold leading-none text-muted/70 select-none" aria-hidden="true">
                {item.step}
              </span>

              {/* Icon */}
              <div className="mt-6 flex h-12 w-12 items-center justify-center border border-secondary/20 bg-secondary/5">
                <item.icon className="h-5 w-5 text-secondary" />
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
