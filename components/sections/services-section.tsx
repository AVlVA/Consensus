"use client"

import { useReveal } from "@/hooks/use-reveal"
import { AnimatedHeading } from "@/components/animated-heading"
import { PartnersCarousel } from "@/components/partners-carousel"

export function ServicesSection() {
  const { ref, isVisible } = useReveal(0.3)

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start flex-col justify-center px-6 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 md:mb-14">
          <AnimatedHeading
            as="h2"
            text="Framework"
            isVisible={isVisible}
            className="mb-2 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl"
          />
          <p
            className="font-mono text-sm text-foreground/60 transition-all duration-700 md:text-base"
            style={{
              transitionDelay: "300ms",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(10px)",
            }}
          >
            / Four pillars of the Consensus truth layer
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-x-16 md:gap-y-10 lg:gap-x-24">
          {[
            {
              title: "Cross-Model Routing",
              description:
                "Every prompt is sent to multiple frontier models in parallel. We compare their outputs token by token to identify agreement and divergence.",
              direction: "top",
            },
            {
              title: "Source Attribution",
              description:
                "Answers are grounded in primary sources — peer-reviewed papers, court filings, SEC disclosures — with inline citations on every claim.",
              direction: "right",
            },
            {
              title: "Disagreement Detection",
              description:
                "When models disagree, Consensus surfaces the divergence, ranks the evidence, and flags uncertainty rather than hiding it.",
              direction: "left",
            },
            {
              title: "Audit Trail",
              description:
                "Every verified answer produces a cryptographically signed receipt — who said what, when, and on what basis.",
              direction: "bottom",
            },
          ].map((service, i) => (
            <ServiceCard key={i} service={service} index={i} isVisible={isVisible} />
          ))}
        </div>

        <div
          className="mt-10 transition-all duration-700 md:mt-14"
          style={{
            transitionDelay: "900ms",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-foreground/50 md:text-[11px]">
            Unified across
          </p>
          <PartnersCarousel />
        </div>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  index,
  isVisible,
}: {
  service: { title: string; description: string; direction: string }
  index: number
  isVisible: boolean
}) {
  const getRevealClass = () => {
    if (!isVisible) {
      switch (service.direction) {
        case "left":
          return "-translate-x-16 opacity-0"
        case "right":
          return "translate-x-16 opacity-0"
        case "top":
          return "-translate-y-16 opacity-0"
        case "bottom":
          return "translate-y-16 opacity-0"
        default:
          return "translate-y-12 opacity-0"
      }
    }
    return "translate-x-0 translate-y-0 opacity-100"
  }

  return (
    <div
      className={`group transition-all duration-700 ${getRevealClass()}`}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="h-px w-8 bg-foreground/30 transition-all duration-300 group-hover:w-12 group-hover:bg-foreground/50" />
        <span className="font-mono text-xs text-foreground/60">0{index + 1}</span>
      </div>
      <h3 className="mb-2 font-sans text-xl font-light text-foreground md:text-2xl">{service.title}</h3>
      <p className="max-w-sm text-sm leading-relaxed text-foreground/80 md:text-base">{service.description}</p>
    </div>
  )
}
