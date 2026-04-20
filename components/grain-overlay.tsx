"use client"

import { useEffect, useRef } from "react"

/**
 * Vintage film grain overlay.
 *
 * Instead of regenerating full-screen white-noise every few frames (which
 * reads as "glitchy" digital static), this renders a small library of
 * pre-baked, gaussian-distributed noise tiles and cycles through them via
 * `createPattern`. The tile is drawn with a slow sub-pixel drift so the
 * grain breathes rather than buzzes - the way real film emulsion does when
 * projected.
 */
export function GrainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
    }

    // Gaussian sample via Box-Muller. Produces a soft, bell-shaped distribution
    // where most grains are subtle and a small minority are noticeable - this
    // is what gives film its characteristic look (vs. uniform random noise
    // which feels like TV static).
    const gaussian = () => {
      let u = 0
      let v = 0
      while (u === 0) u = Math.random()
      while (v === 0) v = Math.random()
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v)
    }

    const TILE_SIZE = 220
    const TILE_COUNT = 6

    // Warm sepia tint baked into the grain itself so it complements the
    // brown/cream palette rather than fighting it.
    const tint = { r: 245, g: 230, b: 210 }

    const makeTile = () => {
      const off = document.createElement("canvas")
      off.width = TILE_SIZE
      off.height = TILE_SIZE
      const octx = off.getContext("2d")
      if (!octx) return off

      const img = octx.createImageData(TILE_SIZE, TILE_SIZE)
      const d = img.data

      for (let i = 0; i < d.length; i += 4) {
        // sigma ~0.22 keeps the distribution tight so the average pixel is
        // almost invisible and only ~5% of grains punch through.
        const g = gaussian() * 0.22
        const brightness = 0.5 + g
        const clamped = Math.max(0, Math.min(1, brightness))

        // Slight luminance variance around the sepia tint.
        d[i] = tint.r * clamped
        d[i + 1] = tint.g * clamped
        d[i + 2] = tint.b * clamped

        // Only the "outlier" grains are visible. The rest ride at very low
        // alpha, which is what keeps the layer from looking like TV static.
        const deviation = Math.abs(g)
        d[i + 3] = Math.min(255, deviation * 420)
      }

      octx.putImageData(img, 0, 0)
      return off
    }

    const tiles: HTMLCanvasElement[] = Array.from({ length: TILE_COUNT }, makeTile)

    let animationId = 0
    let lastSwap = performance.now()
    let tileIndex = 0
    let pattern = ctx.createPattern(tiles[tileIndex], "repeat")

    const SWAP_MS = 90 // ~11 fps grain - slow enough to feel like film, fast enough to live

    const draw = (now: number) => {
      if (now - lastSwap >= SWAP_MS) {
        tileIndex = (tileIndex + 1) % TILE_COUNT
        pattern = ctx.createPattern(tiles[tileIndex], "repeat")
        lastSwap = now
      }

      ctx.save()
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (pattern) {
        // Sub-pixel drift so the grain appears to flow rather than stutter.
        const driftX = Math.sin(now / 2400) * 8
        const driftY = Math.cos(now / 2700) * 8
        ctx.translate(driftX, driftY)
        ctx.fillStyle = pattern
        ctx.fillRect(-driftX, -driftY, canvas.width, canvas.height)
      }

      ctx.restore()

      animationId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener("resize", resize)
    animationId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        // `soft-light` is far gentler than `overlay` - it darkens shadows and
        // lightens highlights by a small amount rather than aggressively
        // inverting midtones. This is exactly how projected film grain reads.
        mixBlendMode: "soft-light",
        opacity: 0.55,
      }}
    />
  )
}
