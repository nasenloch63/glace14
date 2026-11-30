"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

export function SiteFooter() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border bg-[#fafaf9] px-6 py-14 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <Link
              href="/"
              aria-label="Studio Glace14"
              className="inline-block transition-opacity duration-200 hover:opacity-75"
            >
              <Image
                src="/images/logo-mark.png"
                alt="Studio Glace14"
                width={200}
                height={80}
                className="h-10 w-auto object-contain sm:h-11"
              />
            </Link>
            <p className="text-body-xs text-muted-foreground">
              15 Avenue du Général Leclerc · 75014 Paris
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            <Link
              href="/"
              className="studio-link text-body-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("footer.home")}
            </Link>
            <Link
              href="/booking"
              className="studio-link text-body-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("nav.book")}
            </Link>
            <Link
              href="/production"
              className="studio-link text-body-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("nav.production")}
            </Link>
            <Link
              href="/store"
              className="studio-link text-body-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("nav.store")}
            </Link>
            <a
              href="https://instagram.com/glace14studio"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-link text-body-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-body-xs text-muted-foreground sm:flex-row">
          <p>{t("footer.rights")}</p>
          <div className="flex items-center gap-5">
            <Link
              href="/legal#imprint"
              className="studio-link transition-colors hover:text-foreground"
            >
              {t("footer.imprint")}
            </Link>
            <Link
              href="/legal#privacy"
              className="studio-link transition-colors hover:text-foreground"
            >
              {t("footer.privacy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
