"use client"

import { useLanguage } from "@/contexts/language-context"
import { DissolveSegmented } from "@/components/dissolve-segmented"

interface LanguageSwitcherProps {
  variant?: "light" | "dark"
}

export function LanguageSwitcher({ variant = "dark" }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage()

  // variant="light" means light text over a dark hero surface -> dark pill container
  const surface = variant === "light" ? "dark" : "light"

  return (
    <DissolveSegmented<"fr" | "en">
      compact
      surface={surface}
      value={language}
      onChange={setLanguage}
      ariaLabel={language === "fr" ? "Choisir la langue" : "Select language"}
      options={[
        { value: "fr", label: "FR" },
        { value: "en", label: "EN" },
      ]}
    />
  )
}
