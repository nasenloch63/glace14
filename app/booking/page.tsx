"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { ArrowUpRight, Check } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { AnimatedButton } from "@/components/animated-button"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { useLanguage } from "@/contexts/language-context"

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void
    }
  }
}

const CALENDLY_URLS: Record<string, string> = {
  "photo-video-room1": "https://calendly.com/simon-glace14/full_studio",
  "cyclo-room1": "https://calendly.com/simon-glace14/room-1",
  "production-room2": "https://calendly.com/simon-glace14/new-meeting",
}

export default function BookingPage() {
  const [sessionType, setSessionType] = useState("photo-video-room1")
  const [calendlyReady, setCalendlyReady] = useState(false)
  const widgetRef = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  const sessionTypes = [
    {
      value: "photo-video-room1",
      label: t("session.photoVideo"),
      duration: t("session.duration1"),
      price: t("session.price1"),
    },
    {
      value: "cyclo-room1",
      label: t("session.cyclo"),
      duration: t("session.duration1"),
      price: t("session.price2"),
    },
    {
      value: "production-room2",
      label: t("session.room2"),
      duration: t("session.duration2"),
      price: t("session.price3"),
    },
  ]

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]'
    )
    if (existingScript) {
      if (window.Calendly) setCalendlyReady(true)
      else existingScript.addEventListener("load", () => setCalendlyReady(true))
      return
    }

    const script = document.createElement("script")
    script.src = "https://assets.calendly.com/assets/external/widget.js"
    script.async = true
    script.onload = () => setCalendlyReady(true)
    document.head.appendChild(script)
  }, [])

  const initWidget = useCallback(() => {
    const url = CALENDLY_URLS[sessionType]
    if (!url || !calendlyReady || !widgetRef.current || !window.Calendly) return
    widgetRef.current.innerHTML = ""
    window.Calendly.initInlineWidget({
      url,
      parentElement: widgetRef.current,
    })
  }, [sessionType, calendlyReady])

  useEffect(() => {
    initWidget()
  }, [initWidget])

  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Navigation variant="dark" />

      {/* Header */}
      <section className="px-6 pt-32 pb-12 md:px-12 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="studio-hero-enter heading-lg font-heading text-balance">
            {t("booking.pageTitle")}
          </h1>
          <p className="studio-hero-enter-2 mx-auto mt-5 max-w-2xl text-pretty text-body-lg text-muted-foreground">
            {t("booking.pageSubtitle")}
          </p>
        </div>
      </section>

      {/* Tactile Session Selector + Calendly */}
      <section className="px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-body-base font-medium text-foreground">
                <span className="mr-2 font-mono text-xs text-muted-foreground">01</span>
                {t("booking.step1")}
              </p>
              <span className="text-body-xs text-muted-foreground">
                {t("booking.required")}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={t("booking.step1")}>
              {sessionTypes.map((type) => {
                const selected = sessionType === type.value
                return (
                  <button
                    key={type.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSessionType(type.value)}
                    className={`studio-card relative flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.98] ${
                      selected
                        ? "border-[#0b0b0b] bg-[#0b0b0b] text-[#fafaf9] shadow-lg shadow-black/15"
                        : "studio-glass text-foreground hover:border-black/25"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-heading text-sm font-semibold leading-snug">
                        {type.label}
                      </span>
                      <span
                        className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-white/30 bg-white text-[#0b0b0b]"
                            : "border-black/15"
                        }`}
                      >
                        {selected && <Check className="size-3 stroke-[2.5]" aria-hidden="true" />}
                      </span>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-2 pt-3 border-t border-current/10">
                      <span className="font-mono text-xs tabular-nums opacity-75">
                        {type.duration}
                      </span>
                      <span className="font-mono text-xs font-medium tabular-nums">
                        {type.price}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Calendly Embed */}
          {sessionType && CALENDLY_URLS[sessionType] && (
            <div className="space-y-4 border-t border-border pt-8">
              <p className="text-body-base font-medium text-foreground">
                <span className="mr-2 font-mono text-xs text-muted-foreground">02</span>
                {t("booking.step2")}
              </p>
              <div className="studio-glass overflow-hidden rounded-3xl bg-white/90 p-3 sm:p-6">
                <div
                  ref={widgetRef}
                  style={{ minWidth: "300px", height: "700px" }}
                />
              </div>
              <p className="text-body-xs text-muted-foreground">
                {t("booking.calendlyDesc")}
              </p>
              <div className="studio-glass rounded-2xl p-4">
                <p className="text-body-sm text-muted-foreground">
                  <strong className="font-medium text-foreground">
                    {t("booking.nextStep")}
                  </strong>{" "}
                  {t("booking.confirmationMsg")}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* What to Expect */}
      <section className="border-t border-border bg-[#f3f1ee]/60 px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <h2 className="heading-md font-heading text-center text-foreground">
              {t("expect.title")}
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="stagger" className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { n: "01", title: t("expect.step1Title"), desc: t("expect.step1Desc") },
              { n: "02", title: t("expect.step2Title"), desc: t("expect.step2Desc") },
              { n: "03", title: t("expect.step3Title"), desc: t("expect.step3Desc") },
            ].map((step) => (
              <div key={step.n} className="studio-glass rounded-2xl p-6">
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {step.n}
                </span>
                <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-body-xs text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Help */}
      <section className="px-6 py-20 md:px-12">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <h2 className="heading-md font-heading text-foreground">{t("help.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-body-base text-muted-foreground">
            {t("help.description")}
          </p>
          <div className="mt-7 flex justify-center">
            <AnimatedButton
              href="https://instagram.com/glace14studio"
              variant="outline"
              external
            >
              <span>{t("help.instagram")}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </AnimatedButton>
          </div>
        </ScrollReveal>
      </section>

      <SiteFooter />
    </main>
  )
}
