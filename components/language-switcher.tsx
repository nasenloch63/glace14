"use client"

import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"

interface LanguageSwitcherProps {
  variant?: "light" | "dark"
}

export function LanguageSwitcher({ variant = "dark" }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage()
  const isLight = variant === "light"

  return (
    <div
      role="group"
      aria-label={language === "fr" ? "Choisir la langue" : "Select language"}
      className="inline-flex items-center gap-1.5 text-[13px] tracking-wide"
    >
      <button
        type="button"
        onClick={() => setLanguage("fr")}
        aria-pressed={language === "fr"}
        className={cn(
          "studio-link cursor-pointer px-0.5 py-1 transition-colors duration-300",
          language === "fr"
            ? isLight
              ? "font-medium text-white"
              : "font-medium text-[#0b0b0b]"
            : isLight
              ? "font-normal text-white/50 hover:text-white/85"
              : "font-normal text-[#555555]/65 hover:text-[#0b0b0b]"
        )}
      >
        FR
      </button>
      <span
        aria-hidden="true"
        className={cn(
          "select-none text-[11px]",
          isLight ? "text-white/30" : "text-black/20"
        )}
      >
        /
      </span>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={cn(
          "studio-link cursor-pointer px-0.5 py-1 transition-colors duration-300",
          language === "en"
            ? isLight
              ? "font-medium text-white"
              : "font-medium text-[#0b0b0b]"
            : isLight
              ? "font-normal text-white/50 hover:text-white/85"
              : "font-normal text-[#555555]/65 hover:text-[#0b0b0b]"
        )}
      >
        EN
      </button>
    </div>
  )
}
