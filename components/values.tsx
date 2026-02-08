import { CheckCircle2, Gauge, Eye, ShieldCheck } from "lucide-react"

const values = [
  {
    icon: CheckCircle2,
    title: "Completion",
    description: "We don't just start; we finish. We ship production-ready code, every time.",
  },
  {
    icon: Gauge,
    title: "Utility",
    description: "We build for revenue and efficiency, not just aesthetics.",
  },
  {
    icon: Eye,
    title: "Clarity",
    description:
      "No jargon. We explain technical decisions in business terms you understand.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description:
      "We treat every user's data with the highest standard of protection.",
  },
]

export function Values() {
  return (
    <section className="border-t border-border bg-muted/40 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-secondary">
            Our Values
          </p>
          <div className="my-5 h-px w-12 bg-border" aria-hidden="true" />
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            What we stand for
          </h2>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="group">
              <div className="flex h-12 w-12 items-center justify-center border border-secondary/20 bg-secondary/5 transition-colors group-hover:border-secondary/40 group-hover:bg-secondary/10">
                <value.icon className="h-5 w-5 text-secondary" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
