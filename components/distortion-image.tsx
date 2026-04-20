"use client"

import { useRef, useState, useEffect } from "react"

interface DistortionImageProps {
  src: string
  alt: string
  isHovered: boolean
  mouseX: number
  mouseY: number
}

export function DistortionImage({ src, alt, isHovered, mouseX, mouseY }: DistortionImageProps) {
  const filterId = useRef(`dist-${Math.random().toString(36).slice(2, 9)}`)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setScale(isHovered ? 30 : 0)
    })
    return () => cancelAnimationFrame(id)
  }, [isHovered])

  return (
    <div
      className="pointer-events-none fixed z-30 aspect-[4/3] w-[280px] overflow-hidden rounded-sm shadow-2xl transition-all duration-500 ease-out md:w-[360px]"
      style={{
        top: 0,
        left: 0,
        transform: `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%)) scale(${isHovered ? 1 : 0.85})`,
        opacity: isHovered ? 1 : 0,
        transition: "opacity 400ms ease, transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id={filterId.current}>
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale={scale} />
        </filter>
      </svg>
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className="h-full w-full object-cover"
        style={{
          filter: `url(#${filterId.current})`,
          transition: "filter 600ms ease",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#3d2e26]/40 via-transparent to-transparent" />
    </div>
  )
}
