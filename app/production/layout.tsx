import React from "react"
import type { Metadata } from "next"

const SITE_URL = "https://www.glace14.com"
const PAGE_URL = `${SITE_URL}/production`

export const metadata: Metadata = {
  title: "Portfolio Production Photo, Vidéo & Audio",
  description:
    "Découvrez prochainement le portfolio de productions photo, vidéo et audio du Studio Glace14 à Paris 14e. Explorez le studio et réservez votre session.",
  alternates: {
    canonical: "/production",
  },
  openGraph: {
    title: "Portfolio Production | Studio Glace14 Paris",
    description:
      "Productions photo, vidéo et audio réalisées au Studio Glace14, espace créatif de 100 m² à Paris 14e (Denfert-Rochereau).",
    url: PAGE_URL,
    siteName: "Studio Glace14",
    images: [
      {
        url: "/images/studio-hero-hd.jpg",
        width: 2560,
        height: 1706,
        alt: "Portfolio Production Studio Glace14 Paris",
        type: "image/jpeg",
      },
    ],
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio Production | Studio Glace14 Paris",
    description:
      "Portfolio de productions photo, vidéo et audio du Studio Glace14 à Paris 14e.",
    images: ["/images/studio-hero-hd.jpg"],
  },
}

const productionStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Portfolio Production | Studio Glace14 Paris",
      inLanguage: "fr-FR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#studio` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Production", item: PAGE_URL },
      ],
    },
  ],
}

export default function ProductionLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productionStructuredData) }}
      />
      {children}
    </>
  )
}
