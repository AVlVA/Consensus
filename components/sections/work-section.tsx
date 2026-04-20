"use client"

import { useReveal } from "@/hooks/use-reveal"
import { AnimatedHeading } from "@/components/animated-heading"
import { DistortionImage } from "@/components/distortion-image"
import { useState, useEffect } from "react"

const STUDIES = [
  {
    number: "01",
    title: "Medical Literature Reconciliation",
    category: "Healthcare · 6 models",
    year: "2025",
    direction: "left",
    image: "/work/kinetic-typography.jpg",
  },
  {
    number: "02",
    title: "Legal Precedent Verification",
    category: "Jurisprudence · 4 models",
    year: "2025",
    direction: "right",
    image: "/work/generative-patterns.jpg",
  },
  {
    number: "03",
    title: "Financial Disclosure Audit",
    category: "Markets · 5 models",
    year: "2024",
    direction: "left",
    image: "/work/spatial-interface.jpg",
  },
]

export function WorkSection() {
  const { ref, isVisible } = useReveal(0.3)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (hoveredIndex === null) return
    const handleMove = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", handleMove)
    return () => window.removeEventListener("mousemove", handleMove)
  }, [hoveredIndex])

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start items-center px-6 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 md:mb-16">
          <AnimatedHeading
            as="h2"
            text="Research"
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
            / Case studies in cross-model consensus
          </p>
        </div>

        <div className="space-y-6 md:space-y-8">
          {STUDIES.map((study, i) => (
            <StudyCard
              key={i}
              study={study}
              index={i}
              isVisible={isVisible}
              onHover={() => setHoveredIndex(i)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>
      </div>

      {STUDIES.map((study, i) => (
        <DistortionImage
          key={i}
          src={study.image}
          alt={study.title}
          isHovered={hoveredIndex === i}
          mouseX={mouse.x}
          mouseY={mouse.y}
        />
      ))}
    </section>
  )
}

function StudyCard({
  study,
  index,
  isVisible,
  onHover,
  onLeave,
}: {
  study: (typeof STUDIES)[number]
  index: number
  isVisible: boolean
  onHover: () => void
  onLeave: () => void
}) {
  const getRevealClass = () => {
    if (!isVisible) {
      return study.direction === "left" ? "-translate-x-16 opacity-0" : "translate-x-16 opacity-0"
    }
    return "translate-x-0 opacity-100"
  }

  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`group flex items-center justify-between border-b border-foreground/10 py-6 transition-all duration-700 hover:border-foreground/30 md:py-8 ${getRevealClass()}`}
      style={{
        transitionDelay: `${index * 150}ms`,
        marginLeft: index % 2 === 0 ? "0" : "auto",
        maxWidth: index % 2 === 0 ? "85%" : "90%",
      }}
    >
      <div className="flex items-baseline gap-4 md:gap-8">
        <span className="font-mono text-sm text-foreground/30 transition-colors group-hover:text-foreground/70 md:text-base">
          {study.number}
        </span>
        <div>
          <h3 className="mb-1 font-sans text-2xl font-light text-foreground transition-transform duration-500 ease-out group-hover:translate-x-3 md:text-3xl lg:text-4xl">
            {study.title}
          </h3>
          <p className="font-mono text-xs text-foreground/50 md:text-sm">{study.category}</p>
        </div>
      </div>
      <span className="font-mono text-xs text-foreground/30 transition-colors group-hover:text-foreground/60 md:text-sm">
        {study.year}
      </span>
    </div>
  )
}
