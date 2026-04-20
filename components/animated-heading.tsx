"use client"

import type { ReactNode } from "react"

interface AnimatedHeadingProps {
  text: string
  isVisible: boolean
  className?: string
  delayOffset?: number
  as?: "h1" | "h2" | "h3" | "span" | "div"
  children?: ReactNode
}

export function AnimatedHeading({
  text,
  isVisible,
  className = "",
  delayOffset = 0,
  as: Tag = "h2",
}: AnimatedHeadingProps) {
  const words = text.split(" ")

  return (
    <Tag className={className}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block overflow-hidden pb-[0.1em] align-baseline">
          <span
            className="inline-block transition-all ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transitionDuration: "900ms",
              transitionDelay: `${delayOffset + wordIndex * 80}ms`,
              transform: isVisible ? "translateY(0)" : "translateY(110%)",
              opacity: isVisible ? 1 : 0,
            }}
          >
            {word}
          </span>
          {wordIndex < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}
