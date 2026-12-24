import React from "react"
import type { Metadata } from "next"

const SITE_URL = "https://www.glace14.com"
const PAGE_URL = `${SITE_URL}/store`

export const metadata: Metadata = {
  title: "Boutique — Tirages & Objets Créatifs",
  description:
    "La boutique du Studio Glace14 (Paris 14e) : tirages en édition limitée et objets créatifs bientôt disponibles. Découvrez le studio et réservez votre session.",
  alternates: {
    canonical: "/store",
  },
  openGraph: {
    title: "Boutique Glace14 | Studio Glace14 Paris",
    description:
      "Sélection de tirages en édition limitée et d'objets créatifs du Studio Glace14 à Paris 14e.",
    url: PAGE_URL,
    siteName: "Studio Glace14",
    images: [
      {
        url: "/images/studio-hero-hd.jpg",
        width: 2560,
        height: 1706,
        alt: "Boutique Studio Glace14 Paris",
        type: "image/jpeg",
      },
    ],
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boutique Glace14 | Studio Glace14 Paris",
    description:
      "Tirages en édition limitée et objets créatifs du Studio Glace14 à Paris 14e.",
    images: ["/images/studio-hero-hd.jpg"],
  },
}

const storeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Boutique Glace14 | Studio Glace14 Paris",
      inLanguage: "fr-FR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#studio` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Boutique", item: PAGE_URL },
      ],
    },
  ],
}

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeStructuredData) }}
      />
      {children}
    </>
  )
}
