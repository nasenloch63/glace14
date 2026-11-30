"use client"

import React, { type ReactNode } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface AnimatedButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: "primary" | "light" | "glass" | "outline" | "ghost"
  size?: "default" | "small" | "large"
  className?: string
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  external?: boolean
}

export function AnimatedButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "default",
  className,
  disabled = false,
  type = "button",
  external = false,
}: AnimatedButtonProps) {
  const baseStyles = cn(
    "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium tracking-tight",
    "transition-[transform,background-color,border-color,color,box-shadow,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
    disabled && "pointer-events-none opacity-50"
  )

  const variantStyles = {
    primary: "glossy-pill-dark text-[#fafaf9]",
    light: "glossy-pill-light text-[#0b0b0b]",
    glass:
      "studio-glass-dark text-white hover:bg-black/65 hover:border-white/30",
    outline:
      "studio-glass text-[#0b0b0b] hover:border-black/25 hover:bg-white/95",
    ghost:
      "border border-black/10 bg-transparent text-[#0b0b0b] hover:bg-black/[0.04] hover:border-black/20",
  }

  const sizeStyles = {
    small: "min-h-9 px-4 py-2 text-xs",
    default: "min-h-11 px-6 py-2.5 text-sm",
    large: "min-h-12 px-7 py-3 text-sm sm:text-[15px]",
  }

  const combinedClassName = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  )

  if (href) {
    const isExternal = external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")
    if (isExternal) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={onClick}
          className={combinedClassName}
        >
          {children}
        </a>
      )
    }

    return (
      <Link href={href} onClick={onClick} className={combinedClassName}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
    >
      {children}
    </button>
  )
}
