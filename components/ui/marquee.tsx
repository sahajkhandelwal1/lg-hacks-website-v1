import { type ComponentPropsWithoutRef } from "react"

import { cn } from "@/lib/utils"

// Based on Magic UI's Marquee (https://magicui.design/docs/components/marquee),
// trimmed to the horizontal case and changed so that:
//  - only the first copy of the content is reachable by keyboard and
//    screen readers (the repeats are inert),
//  - it pauses on keyboard focus as well as hover,
//  - with reduced motion it stops and becomes a normal scrollable row.

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  /** Pause while the pointer is over it or something inside has focus. */
  pauseOnHover?: boolean
  children: React.ReactNode
  /** How many copies of the content to lay end to end. */
  repeat?: number
}

export function Marquee({
  className,
  pauseOnHover = false,
  children,
  repeat = 3,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex flex-row gap-(--gap) overflow-hidden [--duration:40s] [--gap:1rem] motion-reduce:overflow-x-auto",
        className
      )}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 ? true : undefined}
          inert={i > 0}
          className={cn(
            "flex shrink-0 animate-marquee flex-row gap-(--gap) motion-reduce:animate-none",
            i > 0 && "motion-reduce:hidden",
            pauseOnHover &&
              "group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
