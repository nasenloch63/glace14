"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"

export interface SegmentedOption<T extends string> {
  value: T
  label: string
}

interface DissolveSegmentedProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  surface?: "light" | "dark"
  compact?: boolean
  className?: string
}

export function DissolveSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  surface = "light",
  compact = false,
  className = "",
}: DissolveSegmentedProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [indicator, setIndicator] = useState<{
    left: number
    width: number
    ready: boolean
  }>({ left: 0, width: 0, ready: false })

  function measure() {
    const active = buttonRefs.current[value]
    if (!active || active.offsetWidth === 0) return
    setIndicator({
      left: active.offsetLeft,
      width: active.offsetWidth,
      ready: true,
    })
  }

  useLayoutEffect(() => {
    measure()
    const raf = window.requestAnimationFrame(measure)
    let cancelled = false
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure()
      })
    }
    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, options.length])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const ro = new ResizeObserver(measure)
    ro.observe(container)
    const active = buttonRefs.current[value]
    if (active) ro.observe(active)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, options.length])

  const isDark = surface === "dark"

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={`relative inline-flex max-w-full items-center gap-0.5 rounded-full border p-1 backdrop-blur-xl transition-colors duration-300 ${
        compact ? "overflow-hidden" : "studio-scroll-strip overflow-x-auto"
      } ${
        isDark
          ? "border-white/20 bg-black/35"
          : "border-black/[0.09] bg-white/75 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)]"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-full shadow-sm transition-[transform,width,opacity,background-color] duration-300 ease-[cubic-bezier(0.34,1.35,0.64,1)] motion-reduce:transition-none ${
          isDark ? "bg-white" : "bg-[#0b0b0b]"
        }`}
        style={{
          transform: `translate3d(${indicator.left}px, 0, 0)`,
          width: `${indicator.width}px`,
          opacity: indicator.ready ? 1 : 0,
        }}
      />
      {options.map((opt) => {
        const active = opt.value === value
        const activeClasses = isDark
          ? indicator.ready
            ? "text-[#0b0b0b]"
            : "bg-white text-[#0b0b0b]"
          : indicator.ready
            ? "text-[#fafaf9]"
            : "bg-[#0b0b0b] text-[#fafaf9]"

        const inactiveClasses = isDark
          ? "text-white/75 hover:text-white"
          : "text-[#555555] hover:text-[#0b0b0b]"

        return (
          <button
            key={opt.value}
            ref={(el) => {
              buttonRefs.current[opt.value] = el
            }}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground ${
              compact ? "min-h-7 px-2.5 text-[11px] tracking-wider" : "min-h-9 px-4 text-xs sm:text-sm"
            } ${active ? activeClasses : inactiveClasses}`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
