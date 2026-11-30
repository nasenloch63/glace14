"use client"

import Image from "next/image"
import { Aperture, ArrowDownRight, ArrowUpRight, ConciergeBell, Download, Mail, MapPin, Phone } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { AnimatedButton } from "@/components/animated-button"
import { StudioGallery } from "@/components/studio-gallery"
import { StudioFloorPlan } from "@/components/studio-floor-plan"
import { ScrollReveal } from "@/components/scroll-reveal"
import { CopyButton } from "@/components/copy-button"
import { SiteFooter } from "@/components/site-footer"
import { useLanguage } from "@/contexts/language-context"

export default function Home() {
  const { t, language } = useLanguage()

  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Navigation variant="light" />

      <h1 className="sr-only">
        Studio Glace14 — {t("home.hero.subtitle")}
      </h1>

      {/* Hero Section — Pure Minimalist Stage with Luminous Cool-Blue Studio Photography */}
      <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#162238]">
        {/* Sharpened 2400x1600 Studio Photograph matching the exact cool blue studio tone below */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="studio-hero-image-settle relative h-full w-full">
            <Image
              src="/images/studio-hero-hd.jpg"
              alt="Studio Glace14 Paris interior with 3-sided cyclorama and overhead lighting rig"
              fill
              priority
              sizes="100vw"
              quality={95}
              className="object-cover object-center"
            />
          </div>
          {/* Luminous cool-blue architectural tint + gentle center readability scrim (never muddy grey) */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a3a8a]/38 via-[#1d4199]/14 to-[#16306e]/42" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(20,44,110,0.34)_0%,rgba(20,44,110,0.08)_60%,transparent_100%)]" />
        </div>

        {/* Centerpiece */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-6 pt-24 pb-16 text-center md:px-12">
          <div className="studio-hero-enter mb-6 flex justify-center sm:mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7942371f-2f0a-47b2-b028-981e7ef74872-KlAURp0Tz985M9aGv4Bp6VaRgZKHTb.png"
              alt="Studio Glace14"
              width={900}
              height={300}
              priority
              sizes="(max-width: 640px) 82vw, (max-width: 1024px) 58vw, 680px"
              className="h-36 w-auto select-none object-contain invert drop-shadow-[0_18px_42px_rgba(0,0,0,0.45)] sm:h-48 md:h-60 lg:h-72"
            />
          </div>

          <p className="studio-hero-enter-2 mx-auto max-w-2xl text-pretty text-body-lg font-light text-white/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.38)]">
            {t("home.hero.subtitle")}
          </p>

          <div className="studio-hero-enter-3 mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <AnimatedButton href="/booking" variant="light" size="large">
              <span>{t("home.hero.bookSession")}</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </AnimatedButton>
            <AnimatedButton href="#floor-plan" variant="glass" size="large">
              <span>{t("home.hero.viewFloorPlan")}</span>
              <ArrowDownRight
                className="size-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* Room 1 — Main Production Space (original left + shutter image reveal) */}
      <section className="overflow-x-clip px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
            <ScrollReveal variant="left">
              <h2 className="heading-sm font-heading text-foreground">
                {t("room1.title")}
              </h2>
              <p className="mt-5 text-pretty text-body-base text-muted-foreground">
                {t("room1.description")}
              </p>
              <p className="mt-4 text-pretty text-body-base text-muted-foreground">
                {language === "fr"
                  ? "Le plateau principal s'adapte instantanément aux configurations colorama, fond noir ou fond vert grâce à un système d'éclairage professionnel entièrement piloté par tablette."
                  : "The main stage adapts rapidly to colorama, black screen, and green screen setups, backed by a full tablet-controlled professional lighting grid."}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="image" delay={0.12}>
              <div className="studio-glass studio-card group relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.12-5LanCdWuPSj80hFIwAkaljIkBMIbtO.jpeg"
                  alt="Room 1 main production space"
                  fill
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 48vw"
                  loading="lazy"
                  quality={88}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cyclorama Section */}
      <section className="overflow-x-clip px-6 py-20 md:px-12 md:py-28">
        <div className="section-divider mx-auto mb-20 max-w-6xl md:mb-24" />
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
            <ScrollReveal variant="image" className="order-2 md:order-1">
              <div className="studio-glass studio-card group relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.11%20(2)-2hNQcYAQcP41xs9RKqAAV1AQMk7OSP.jpeg"
                  alt="Cyclorama 3-sided backdrop space"
                  fill
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 48vw"
                  loading="lazy"
                  quality={88}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={0.12} className="order-1 md:order-2">
              <h2 className="heading-sm font-heading text-foreground">
                Cyclorama
              </h2>
              <p className="mt-5 text-pretty text-body-base text-muted-foreground">
                {t("cyclo.description")}
              </p>
              <p className="mt-4 text-pretty text-body-base text-muted-foreground">
                {language === "fr"
                  ? "Des rideaux noirs et verts chromakey sont disponibles sur demande, accompagnés d'options de sol vinyle professionnel et d'un espace détente pensé pour les équipes et les clients."
                  : "Black and chromakey green curtains are available on demand alongside professional vinyl flooring options and a comfortable lounge area for clients and crew."}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Room 2 — Creative & Audio Production Room */}
      <section className="overflow-x-clip px-6 py-20 md:px-12 md:py-28">
        <div className="section-divider mx-auto mb-20 max-w-6xl md:mb-24" />
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
            <ScrollReveal variant="left">
              <h2 className="heading-sm font-heading text-foreground">
                {t("room2.title")}
              </h2>
              <p className="mt-5 whitespace-pre-line text-pretty text-body-base text-muted-foreground">
                {t("room2.description")}
              </p>
              <p className="mt-4 text-pretty text-body-base text-muted-foreground">
                {language === "fr"
                  ? "Deux postes de travail dédiés, une station de montage complète, un espace détente équipe et des portants stylisme permettent d'enchaîner tournage, enregistrement et post-production au même endroit."
                  : "Two dedicated workstations, a comfortable team lounge, and wardrobe racks make it effortless to move between recording, live streaming, and post-production."}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="image" delay={0.12}>
              <div className="studio-glass studio-card group relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIMON_PHOTOS_GLACE14STUDIO%206-FREAa5I5kAyfJBgnzn9etUqq8sMhvn.jpg"
                  alt="Room 2 creative studio and production space"
                  fill
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 48vw"
                  loading="lazy"
                  quality={88}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Studio Floor Plan + Interactive 3D Model */}
      <div id="floor-plan">
        <StudioFloorPlan />
      </div>

      {/* Studio Gallery */}
      <div id="gallery">
        <StudioGallery />
      </div>

      {/* Equipment & Services — refined icons, zero numbering */}
      <section className="overflow-x-clip border-t border-border px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal variant="up" className="mb-12 max-w-2xl">
            <h2 className="heading-md font-heading text-foreground">
              {t("equipment.title")}
            </h2>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {/* Equipment Card */}
            <ScrollReveal variant="left" className="h-full">
              <div className="studio-glass studio-card flex h-full flex-col rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-black/[0.09] bg-[#0b0b0b] text-[#fafaf9] shadow-sm">
                    <Aperture className="size-5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    {t("equipment.equipment")}
                  </h3>
                </div>
                <p className="mt-4 text-body-sm text-muted-foreground">
                  {t("equipment.equipmentDesc")}
                </p>
                <ul className="mt-6 divide-y divide-border/60 border-t border-border/60">
                  {Array.from({ length: 12 }, (_, i) => t(`equipment.item${i + 1}`)).map(
                    (item, index) => (
                      <li
                        key={index}
                        className="py-2.5 text-body-sm text-foreground/90"
                      >
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </ScrollReveal>

            {/* Services & Amenities Card */}
            <ScrollReveal variant="right" delay={0.12} className="h-full">
              <div className="studio-glass studio-card flex h-full flex-col rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-black/[0.09] bg-[#0b0b0b] text-[#fafaf9] shadow-sm">
                    <ConciergeBell className="size-5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    {t("equipment.services")}
                  </h3>
                </div>
                <p className="mt-4 text-body-sm text-muted-foreground">
                  {t("equipment.servicesDesc")}
                </p>
                <ul className="mt-6 divide-y divide-border/60 border-t border-border/60">
                  {Array.from({ length: 8 }, (_, i) => t(`services.item${i + 1}`)).map(
                    (item, index) => (
                      <li
                        key={index}
                        className="py-2.5 text-body-sm text-foreground/90"
                      >
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="overflow-x-clip px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal variant="scale">
            <div className="studio-glass rounded-3xl bg-[#f3f1ee]/85 px-6 py-14 text-center sm:px-12 md:py-20">
              <h2 className="heading-md font-heading text-foreground">
                {t("cta.title")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-body-base text-muted-foreground">
                {t("cta.description")}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <AnimatedButton href="/booking" variant="primary" size="large">
                  <span>{t("cta.button")}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </AnimatedButton>
                <a
                  href="/glace14-brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("cta.brochureAria")}
                  className="studio-glass inline-flex min-h-12 items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-medium text-foreground transition-[transform,border-color,background-color] duration-200 hover:border-black/25 hover:bg-white active:scale-[0.97]"
                >
                  <Download className="size-4 shrink-0" aria-hidden="true" />
                  <span>{t("cta.brochure")}</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section with Tactile Copy + Dust Toast */}
      <section className="overflow-x-clip border-t border-border px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
            <ScrollReveal variant="left">
              <h2 className="heading-md font-heading text-foreground">
                {t("contact.title")}
              </h2>
              <p className="mt-4 max-w-md text-pretty text-body-base text-muted-foreground">
                {t("contact.description")}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={0.12} className="flex flex-col gap-3">
              <div className="studio-glass studio-card flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-foreground">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{t("contact.phone")}</p>
                    <a
                      href="tel:+33648133831"
                      className="studio-link font-mono text-sm font-medium tabular-nums text-foreground"
                    >
                      {t("contact.phoneValue")}
                    </a>
                  </div>
                </div>
                <CopyButton
                  value="+33 6 48 13 38 31"
                  label={language === "fr" ? "Copier le numéro" : "Copy phone number"}
                  toastText={
                    language === "fr"
                      ? "Numéro copié dans le presse-papiers"
                      : "Phone number copied to clipboard"
                  }
                />
              </div>

              <div className="studio-glass studio-card flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-foreground">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{t("contact.email")}</p>
                    <a
                      href="mailto:simon@glace14.com"
                      className="studio-link text-sm font-medium text-foreground"
                    >
                      {t("contact.emailValue")}
                    </a>
                  </div>
                </div>
                <CopyButton
                  value="simon@glace14.com"
                  label={language === "fr" ? "Copier l'email" : "Copy email"}
                  toastText={
                    language === "fr"
                      ? "Email copié dans le presse-papiers"
                      : "Email copied to clipboard"
                  }
                />
              </div>

              <div className="studio-glass studio-card flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-foreground">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{t("contact.location")}</p>
                    <p className="text-sm font-medium text-foreground">
                      {t("contact.locationValue")}
                    </p>
                  </div>
                </div>
                <CopyButton
                  value="15 Avenue du Général Leclerc, 75014 Paris, FRANCE"
                  label={language === "fr" ? "Copier l'adresse" : "Copy address"}
                  toastText={
                    language === "fr"
                      ? "Adresse copiée dans le presse-papiers"
                      : "Address copied to clipboard"
                  }
                />
              </div>

              <a
                href="https://instagram.com/glace14studio"
                target="_blank"
                rel="noopener noreferrer"
                className="studio-glass studio-card flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5"
              >
                <div>
                  <p className="text-xs text-muted-foreground">{t("contact.instagram")}</p>
                  <p className="text-sm font-medium text-foreground">@glace14studio</p>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
