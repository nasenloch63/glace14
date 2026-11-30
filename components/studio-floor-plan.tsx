"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import dynamic from "next/dynamic"
import { Maximize2, X } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { ScrollReveal } from "@/components/scroll-reveal"
import { DissolveSegmented } from "@/components/dissolve-segmented"

const Studio3DViewer = dynamic(
  () => import("@/components/studio-3d-viewer").then((m) => m.Studio3DViewer),
  {
    ssr: false,
    loading: () => (
      <div className="studio-glass flex h-[460px] w-full items-center justify-center rounded-3xl bg-[#f4f3f0] text-sm text-muted-foreground sm:h-[560px] md:h-[620px]">
        3D…
      </div>
    ),
  }
)

const FLOOR_PLAN_SRC =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-11%20at%2009.57.52-p8N8AIc5gLB6jqee1CoSilQiUfFMkM.jpeg"

type PlanViewMode = "2d" | "3d"

export function StudioFloorPlan() {
  const { t, language } = useLanguage()
  const [viewMode, setViewMode] = useState<PlanViewMode>("2d")
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false)
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [zoomed])

  const specs = [
    {
      title: "Cyclorama",
      detail: `${t("floorPlan.cyclo")} · ${t("floorPlan.cycloHeight")}`,
    },
    {
      title: language === "fr" ? "Studio Principal" : "Main Studio",
      detail: t("floorPlan.mainStudio"),
    },
    {
      title: language === "fr" ? "Surface Totale" : "Total Space",
      detail: `${t("floorPlan.totalSpace")} · ${t("floorPlan.productionRoom")}`,
    },
  ]

  return (
    <section className="border-t border-border bg-[#f3f1ee]/60 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="heading-md font-heading text-foreground">
              {t("floorPlan.title")}
            </h2>
            <p className="mt-2 max-w-xl text-body-base text-muted-foreground">
              {t("floorPlan.description")}
            </p>
          </div>

          <div className="shrink-0">
            <DissolveSegmented<PlanViewMode>
              surface="light"
              value={viewMode}
              onChange={setViewMode}
              ariaLabel={
                language === "fr"
                  ? "Afficher le plan 2D ou le modèle 3D"
                  : "Switch between 2D floor plan and 3D studio model"
              }
              options={[
                {
                  value: "2d",
                  label: language === "fr" ? "Plan 2D" : "2D Plan",
                },
                {
                  value: "3d",
                  label: language === "fr" ? "Modèle 3D" : "3D Model",
                },
              ]}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale">
          {viewMode === "2d" ? (
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label={
                language === "fr"
                  ? "Agrandir le plan du studio"
                  : "Expand studio floor plan"
              }
              className="studio-glass studio-card group relative block w-full cursor-pointer overflow-hidden rounded-3xl bg-white/90 p-4 text-left sm:p-6 md:p-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <div className="relative mx-auto h-[440px] w-full max-w-3xl sm:h-[540px] md:h-[620px]">
                <Image
                  src={FLOOR_PLAN_SRC}
                  alt="glace14 studio floor plan showing cyclorama, main studio, and production areas — 96.76m² (5.90 × 16.40m)"
                  fill
                  className="object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
                  loading="lazy"
                  sizes="(max-width: 768px) 92vw, 768px"
                  quality={90}
                />
              </div>

              <span className="studio-glass absolute right-5 top-5 inline-flex size-10 items-center justify-center rounded-full text-[#0b0b0b] transition-transform duration-200 group-hover:scale-105">
                <Maximize2 className="size-4" aria-hidden="true" />
              </span>
            </button>
          ) : (
            <Studio3DViewer language={language} />
          )}
        </ScrollReveal>

        {/* Clean Studio Spec Cards */}
        <ScrollReveal
          variant="stagger"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6"
        >
          {specs.map((spec) => (
            <div
              key={spec.title}
              className="studio-glass studio-card rounded-2xl p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {spec.title}
              </h3>
              <p className="mt-2 text-body-sm text-muted-foreground">
                {spec.detail}
              </p>
            </div>
          ))}
        </ScrollReveal>
      </div>

      {/* Floor Plan Frosted Lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("floorPlan.title")}
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label={language === "fr" ? "Fermer" : "Close"}
            className="studio-glass-dark absolute right-5 top-5 inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 active:scale-90"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-studio-modal relative h-[82vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white p-4 shadow-2xl sm:p-8"
          >
            <Image
              src={FLOOR_PLAN_SRC}
              alt="glace14 studio floor plan — 96.76m²"
              fill
              className="object-contain p-4 sm:p-6"
              sizes="90vw"
              quality={95}
              priority
            />
          </div>
        </div>
      )}
    </section>
  )
}
