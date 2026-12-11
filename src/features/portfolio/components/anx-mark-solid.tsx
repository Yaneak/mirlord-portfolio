"use client"

import { useSound } from "@/hooks/soundcn/use-sound"
import { metalClickSound } from "@/lib/soundcn/metal-click"

/**
 * The site masthead wordmark. Keeps the same click-to-play sound and hatch
 * treatment as the original mark, rendered as type instead of an extruded
 * SVG glyph so the name can change without redrawing a path.
 */
export function AnxMarkSolid() {
  const [play] = useSound(metalClickSound)

  return (
    <div
      className="w-full cursor-pointer select-none py-1"
      onMouseDown={() => play()}
      aria-hidden
    >
      <span className="block text-[clamp(3rem,13vw,7.5rem)] leading-[0.85] font-semibold tracking-[-0.02em] text-foreground uppercase">
        Mirlord
      </span>
      <div className="mt-3 h-2.5 w-full bg-[repeating-linear-gradient(-45deg,var(--foreground)_0_1px,transparent_1px_6px)] opacity-55" />
    </div>
  )
}
