"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/contexts/language-context"

const navLinks = [
  { href: "/production", key: "nav.production" },
  { href: "/store", key: "nav.store" },
  { href: "/#gallery", key: "nav.gallery" },
  { href: "/booking", key: "nav.book" },
]

interface NavigationProps {
  variant?: "light" | "dark"
}

export function Navigation({ variant = "dark" }: NavigationProps) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const { t, language } = useLanguage()
  const [pastHero, setPastHero] = useState(!isHome)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (!isHome) {
        setPastHero(true)
      } else {
        const heroThreshold = Math.max(window.innerHeight - 92, 460)
        setPastHero(y >= heroThreshold)
      }
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [isHome])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open])

  // Seamless full-width frosted glass bar — NEVER snaps between square and pill.
  // Smoothly cross-fades from dark translucent glass over the Hero to alabaster light glass once past the Hero.
  const overDarkHero = isHome && variant === "light" && !pastHero

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}
        className={cn(
          "w-full border-b backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          overDarkHero
            ? scrolled
              ? "border-white/[0.14] bg-black/48 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.5)]"
              : "border-white/[0.1] bg-black/22"
            : "border-black/[0.08] bg-[#fafaf9]/84 shadow-[0_10px_32px_-22px_rgba(11,11,11,0.16)]"
        )}
      >
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-[70px] lg:px-12">
          {/* Desktop Left Links */}
          <ul className="hidden items-center gap-7 lg:flex lg:gap-9">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-active={active}
                    className={cn(
                      "studio-link text-[13px] font-medium tracking-wide transition-colors duration-300",
                      overDarkHero
                        ? active
                          ? "text-white"
                          : "text-white/80 hover:text-white"
                        : active
                          ? "text-[#0b0b0b]"
                          : "text-[#555555] hover:text-[#0b0b0b]"
                    )}
                  >
                    {t(link.key)}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Center Brand Mark */}
          <Link
            href="/"
            className={cn(
              "flex flex-col items-start leading-none transition-colors duration-300 hover:opacity-75 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:items-center",
              overDarkHero ? "text-white" : "text-[#0b0b0b]"
            )}
          >
            <span className="font-mono text-[9px] font-medium uppercase tracking-[0.34em] opacity-75">
              Studio
            </span>
            <span className="font-display text-sm font-bold uppercase tracking-[0.08em] sm:text-base">
              GLACE14
            </span>
          </Link>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <LanguageSwitcher variant={overDarkHero ? "light" : "dark"} />

            <Link
              href="/booking"
              className={cn(
                "hidden min-h-9 items-center gap-1.5 px-4 text-xs font-medium lg:inline-flex",
                overDarkHero ? "glossy-pill-light" : "glossy-pill-dark"
              )}
            >
              <span>{t("nav.book")}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={
                open
                  ? language === "fr"
                    ? "Fermer le menu"
                    : "Close menu"
                  : language === "fr"
                    ? "Ouvrir le menu"
                    : "Open menu"
              }
              aria-expanded={open}
              aria-controls="glace14-mobile-nav"
              className={cn(
                "relative inline-flex size-9 cursor-pointer items-center justify-center rounded-full border transition-[border-color,background-color,color,transform] duration-300 active:scale-90 lg:hidden",
                overDarkHero
                  ? "border-white/20 bg-black/35 text-white"
                  : "border-black/10 bg-white/90 text-[#0b0b0b]"
              )}
            >
              <Menu
                aria-hidden="true"
                className={cn(
                  "absolute size-4 transition-[opacity,transform] duration-200",
                  open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
              />
              <X
                aria-hidden="true"
                className={cn(
                  "absolute size-4 transition-[opacity,transform] duration-200",
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Spring-Animated Frosted Mobile/Tablet Drawer */}
      <div className="mx-auto mt-2.5 max-w-md px-3 sm:px-5 lg:hidden">
        <div
          id="glace14-mobile-nav"
          data-open={open}
          aria-hidden={!open}
          inert={!open}
          className="mobile-menu-shell"
        >
          <div className="studio-glass min-h-0 overflow-hidden rounded-3xl bg-white/[0.97] shadow-2xl shadow-black/15">
            <div className="p-3">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium text-[#0b0b0b] transition-colors hover:bg-black/[0.04]"
                    >
                      <span>{t(link.key)}</span>
                      <ArrowUpRight className="size-4 text-[#555555]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-black/[0.07] pt-3">
                <Link
                  href="/booking"
                  onClick={() => setOpen(false)}
                  className="glossy-pill-dark flex min-h-11 w-full items-center justify-center gap-2 text-xs font-medium"
                >
                  <span>{t("home.hero.bookSession")}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
