"use client"

import { ArrowUpRight } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { AnimatedButton } from "@/components/animated-button"
import { SiteFooter } from "@/components/site-footer"
import { useLanguage } from "@/contexts/language-context"

export default function StorePage() {
  const { language } = useLanguage()

  return (
    <main className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <Navigation variant="dark" />

      <section className="flex flex-1 items-center justify-center px-6 pt-32 pb-20 md:px-12">
        <div className="studio-glass mx-auto max-w-2xl rounded-3xl p-8 text-center sm:p-12">
          <h1 className="studio-hero-enter heading-lg font-heading text-balance">
            {language === "fr" ? "Boutique Glace14" : "Glace14 Store"}
          </h1>

          <p className="studio-hero-enter-2 mt-5 text-pretty text-body-lg text-muted-foreground">
            {language === "fr"
              ? "Notre sélection de tirages en édition limitée et d'objets créatifs sera bientôt disponible ici. En attendant, explorez le studio et planifiez votre prochaine production."
              : "Our curated collection of limited-edition prints and studio objects will be available here soon. In the meantime, explore our spaces and book your next session."}
          </p>

          <div className="studio-hero-enter-3 mt-8 flex flex-wrap justify-center gap-3.5">
            <AnimatedButton href="/" variant="outline" size="large">
              {language === "fr" ? "Découvrir le Studio" : "Explore Studio"}
            </AnimatedButton>
            <AnimatedButton href="/booking" variant="primary" size="large">
              <span>{language === "fr" ? "Réserver" : "Book Now"}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </AnimatedButton>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
