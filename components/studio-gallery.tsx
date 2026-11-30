"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { DissolveSegmented } from "@/components/dissolve-segmented"
import { useLanguage } from "@/contexts/language-context"

type GalleryCategory = "all" | "studio" | "production"

interface GalleryImage {
  src: string
  category: Exclude<GalleryCategory, "all">
  altEn: string
  altFr: string
  titleEn: string
  titleFr: string
  descEn: string
  descFr: string
}

const galleryImages: GalleryImage[] = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.11%20%282%29-wqkzTb618NIN2nsakEI0VCCbFhYkvv.jpeg",
    category: "studio",
    altEn: "Multi-purpose production area with table and seating",
    altFr: "Espace de production principal avec table et espace détente",
    titleEn: "Main Production Area",
    titleFr: "Espace de Production Principal",
    descEn: "Open studio space with workspace table, lounge seating, styling mannequin, and equipment storage.",
    descFr: "Espace studio ouvert avec table de travail, coin salon, mannequin de stylisme et rangement matériel.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.11%20%281%29-ca5iTkMtPkaCZanSKWsJhkpIQ40CAw.jpeg",
    category: "studio",
    altEn: "Styling station with makeup mirror and lighting",
    altFr: "Loge et station de maquillage éclairée",
    titleEn: "Styling & Makeup Station",
    titleFr: "Loge & Maquillage",
    descEn: "Dedicated dressing area with illuminated mirror, styling furniture, and makeup preparation desk.",
    descFr: "Loge dédiée avec miroir éclairé, mobilier de stylisme et poste de préparation maquillage.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.09-nfWqqGrDFn7oEZx5xHjfAEcOqKMcOV.jpeg",
    category: "studio",
    altEn: "Studio space with white cyclorama backdrop",
    altFr: "Espace cyclorama blanc 3 faces avec éclairage suspendu",
    titleEn: "Cyclorama Production Space",
    titleFr: "Cyclorama 3 Faces",
    descEn: "3-sided white cyclorama with overhead lighting rig and client seating area.",
    descFr: "Cyclorama blanc 3 faces avec gril d'éclairage suspendu et espace clients.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.10-pM16YVZQCGuIHasPC0SKCbrjBL9l6T.jpeg",
    category: "studio",
    altEn: "Studio overview with cyclorama and working areas",
    altFr: "Vue d'ensemble du studio avec cyclorama et zones de travail",
    titleEn: "Complete Studio Layout",
    titleFr: "Vue Globale du Studio",
    descEn: "Wide perspective of the integrated production space, cyclorama, and equipment racks.",
    descFr: "Perspective complète réunissant le cyclorama, les zones techniques et l'espace créatif.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.10%20%282%29-EHJOb1yTKFo4ghGZpW4S0G8Gn8nAvQ.jpeg",
    category: "studio",
    altEn: "Multi-functional studio with dining and production zones",
    altFr: "Studio modulable combinant production, réunion et salon",
    titleEn: "Collaborative Workspace",
    titleFr: "Espace Collaboratif",
    descEn: "Versatile layout combining shooting zone, meeting table, lounge seating, and styling setup.",
    descFr: "Agencement modulable combinant plateau, table de réunion, coin salon et loge.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.10%20%281%29-8O8VHVehamMEhAFsPjG9DQkYwlh2OT.jpeg",
    category: "studio",
    altEn: "Professional equipment storage and shelving",
    altFr: "Rangement d'équipements professionnels et éclairage",
    titleEn: "Equipment Storage",
    titleFr: "Rangement Matériel",
    descEn: "Organized shelving for lighting modifiers, stands, cameras, and production accessories.",
    descFr: "Stockage structuré pour projecteurs, modeleurs, pieds et accessoires de tournage.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.12-6EFoqkCJrrfmZQrrG9BfIyb9MFSBPB.jpeg",
    category: "studio",
    altEn: "Clean white cyclorama backdrop with lighting rig",
    altFr: "Cyclorama blanc immaculé avec système d'éclairage",
    titleEn: "Infinite Cyclorama Wall",
    titleFr: "Fond Infini Blanc",
    descEn: "Clean white cyclorama paired with tablet-controlled overhead lighting.",
    descFr: "Mur infini blanc couplé au système d'éclairage piloté par tablette.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-30%20at%2019.05.11-exdrIMHlgGwLhgp8UBQxhOUVPt0vT3.jpeg",
    category: "studio",
    altEn: "Studio service counter with espresso machine and refrigerator",
    altFr: "Espace café, réfrigérateur et comptoir de production",
    titleEn: "Hospitality & Prep Bar",
    titleFr: "Espace Café & Préparation",
    descEn: "Espresso station, full refrigerator, and prep counter ready for full-day shoots.",
    descFr: "Machine à expresso, réfrigérateur complet et comptoir pour vos journées de tournage.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIMON_PHOTOS_GLACE14STUDIO%206-QUoZpwyE5LolWnlnlGBI0k5f3veZRi.jpg",
    category: "production",
    altEn: "Room 2 production workspace with teal seating and blue ambient lighting",
    altFr: "Salle 2 de production avec assises bleu canard et éclairage néon",
    titleEn: "Room 2 — Production Hub",
    titleFr: "Salle 2 — Hub de Production",
    descEn: "Sound-proof creative room with dual workstations, lounge sofa, and controlled ambient lighting.",
    descFr: "Salle insonorisée avec deux postes de travail, canapé lounge et éclairage d'ambiance contrôlé.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIMON_PHOTOS_GLACE14STUDIO%202-Ora2TXJj2kmnWM5dFLisloE73qiOvr.jpg",
    category: "production",
    altEn: "Studio interior with wooden desks and blue accents",
    altFr: "Intérieur Salle 2 avec bureaux bois et éclairage bleu",
    titleEn: "Integrated Creative Suite",
    titleFr: "Suite Créative Intégrée",
    descEn: "Wooden editing desks, equipment racks, wardrobe area, and ambient LED ceiling strips.",
    descFr: "Bureaux de montage en bois, rangements techniques, penderie et bandeaux LED au plafond.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIMON_PHOTOS_GLACE14STUDIO%204-KbF48P4fcVoKIc3P0LzXX6RmptHrUL.jpg",
    category: "production",
    altEn: "Overview of production area with multiple workstations",
    altFr: "Vue plongeante sur les postes de post-production et audio",
    titleEn: "Post-Production & Audio",
    titleFr: "Post-Production & Audio",
    descEn: "Interconnected workstations equipped for editing, color grading, podcasting, and streaming.",
    descFr: "Postes connectés pensés pour le montage, l'étalonnage, le podcast et le streaming.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIMON_PHOTOS_GLACE14STUDIO%201-u9qzwZzGnJEOq5RHGq46JlLb8P9d80.jpg",
    category: "production",
    altEn: "Production workspace with purple ambient lighting",
    altFr: "Salle 2 sous ambiance lumineuse violette",
    titleEn: "Ambient Lighting Control",
    titleFr: "Ambiance Lumineuse Modulable",
    descEn: "Light-proof Room 2 featuring customizable RGB ambient accents and monitoring setup.",
    descFr: "Salle 2 occultée avec éclairage d'ambiance RGB modulable et stations de monitoring.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIMON_PHOTOS_GLACE14STUDIO%2010-7aGyG3TXEIE52zuZPDlw2ECyV5pX9m.jpg",
    category: "production",
    altEn: "Creative studio space with purple lighting and lounge seating",
    altFr: "Espace détente et stylisme en Salle 2",
    titleEn: "Client Lounge & Wardrobe",
    titleFr: "Salon Clients & Stylisme",
    descEn: "Comfortable client seating paired with production desks and wardrobe racks.",
    descFr: "Espace détente confortable associé aux bureaux de production et portants vêtements.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIMON_PHOTOS_GLACE14STUDIO-C9RSlrm1T26skuQDqxWtlj2R7t5Sl7.jpg",
    category: "production",
    altEn: "Room 2 creative studio with neon lighting and production setup",
    altFr: "Vue complète de la Salle 2 de production",
    titleEn: "Focused Production Room",
    titleFr: "Salle de Production Dédiée",
    descEn: "Acoustic and light-controlled 25m² room engineered for audio and post-production.",
    descFr: "Salle de 25 m² traitée acoustiquement et occultée pour l'audio et la post-production.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTOS%20SIMON%20STUDIO%20SAMU-okLmVro0gKAqMloZksBsLiZ78LdKQE.jpg",
    category: "production",
    altEn: "Studio interior showcasing neon lighting and production workspace",
    altFr: "Intérieur du studio avec ambiance néon et postes de travail",
    titleEn: "Evening Studio Atmosphere",
    titleFr: "Atmosphère Studio Nocturne",
    descEn: "Orchestrated lighting setup for music sessions, video podcasts, and late edits.",
    descFr: "Mise en lumière sur mesure pour sessions musicales, podcasts vidéo et montages.",
  },
]

export function StudioGallery() {
  const { t, language } = useLanguage()
  const [category, setCategory] = useState<GalleryCategory>("all")
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () =>
      category === "all"
        ? galleryImages
        : galleryImages.filter((img) => img.category === category),
    [category]
  )

  const close = useCallback(() => setActiveIndex(null), [])
  const next = useCallback(
    () =>
      setActiveIndex((prev) =>
        prev === null ? 0 : (prev + 1) % filtered.length
      ),
    [filtered.length]
  )
  const prev = useCallback(
    () =>
      setActiveIndex((prev) =>
        prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
      ),
    [filtered.length]
  )

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") next()
      if (e.key === "ArrowLeft") prev()
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [activeIndex, close, next, prev])

  const selected = activeIndex !== null ? filtered[activeIndex] : null

  return (
    <section className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Header + Sliding Segmented Filter */}
        <ScrollReveal className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="heading-md font-heading text-foreground">
              {t("gallery.title")}
            </h2>
            <p className="mt-3 text-body-base text-muted-foreground">
              {language === "fr"
                ? "Découvrez nos espaces modulables pour la photo, la vidéo et l'audio. Cliquez sur une image pour l'agrandir."
                : "Explore our modular studio spaces for photo, video, and audio production. Select any frame for full view."}
            </p>
          </div>

          <div className="shrink-0">
            <DissolveSegmented<GalleryCategory>
              surface="light"
              value={category}
              onChange={(nextCat) => {
                setCategory(nextCat)
                setActiveIndex(null)
              }}
              ariaLabel={
                language === "fr"
                  ? "Filtrer la galerie par espace"
                  : "Filter gallery by space"
              }
              options={[
                { value: "all", label: language === "fr" ? "Tout" : "All" },
                {
                  value: "studio",
                  label: language === "fr" ? "Salle 1 & Cyclorama" : "Room 1 & Cyclorama",
                },
                {
                  value: "production",
                  label: language === "fr" ? "Salle 2 & Audio" : "Room 2 & Audio",
                },
              ]}
            />
          </div>
        </ScrollReveal>

        {/* Clean Architectural Grid — original staggered scroll reveal */}
        <ScrollReveal
          key={category}
          variant="stagger"
          className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3"
        >
          {filtered.map((image, index) => {
            const title = language === "fr" ? image.titleFr : image.titleEn
            const alt = language === "fr" ? image.altFr : image.altEn
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${language === "fr" ? "Voir" : "View"}: ${title}`}
                className="studio-card group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-black/[0.07] bg-[#eeece8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <Image
                  src={image.src}
                  alt={alt}
                  fill
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  quality={85}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="studio-glass-dark pointer-events-none absolute right-3.5 top-3.5 inline-flex size-8 items-center justify-center rounded-full text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                </span>
              </button>
            )
          })}
        </ScrollReveal>
      </div>

      {/* Architectural Frosted Lightbox */}
      {selected && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === "fr" ? selected.titleFr : selected.titleEn}
          onClick={close}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={close}
            aria-label={language === "fr" ? "Fermer" : "Close"}
            className="studio-glass-dark absolute right-5 top-5 z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 active:scale-90"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label={language === "fr" ? "Image précédente" : "Previous image"}
            className="studio-glass-dark absolute left-4 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 active:scale-90 sm:left-6"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label={language === "fr" ? "Image suivante" : "Next image"}
            className="studio-glass-dark absolute right-4 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 active:scale-90 sm:right-6"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>

          <figure
            key={selected.src}
            onClick={(e) => e.stopPropagation()}
            className="animate-studio-modal flex max-h-[88vh] w-full max-w-5xl flex-col items-center gap-5"
          >
            <div className="relative h-[68vh] w-full overflow-hidden rounded-2xl">
              <Image
                src={selected.src}
                alt={language === "fr" ? selected.altFr : selected.altEn}
                fill
                className="object-contain"
                sizes="90vw"
                quality={92}
                priority
              />
            </div>

            <figcaption className="flex max-w-2xl flex-col items-center gap-1.5 text-center text-white">
              <div className="flex items-center gap-3">
                <span className="font-heading text-lg font-medium sm:text-xl">
                  {language === "fr" ? selected.titleFr : selected.titleEn}
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-xs tabular-nums text-white/80">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(filtered.length).padStart(2, "0")}
                </span>
              </div>
              <p className="text-body-xs text-white/70">
                {language === "fr" ? selected.descFr : selected.descEn}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
