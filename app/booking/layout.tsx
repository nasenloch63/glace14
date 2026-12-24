import React from "react"
import type { Metadata } from "next"

const SITE_URL = "https://www.glace14.com"
const PAGE_URL = `${SITE_URL}/booking`

export const metadata: Metadata = {
  title: "Réserver le Studio Photo, Vidéo & Audio",
  description:
    "Réservez en ligne au Studio Glace14 (Paris 14e) : Salle 1 Photo/Vidéo 60€ HT/h, Cyclorama 3 faces 50€ HT/h, Salle 2 audio insonorisée 10€ HT/h.",
  alternates: {
    canonical: "/booking",
  },
  openGraph: {
    title: "Réserver le Studio | Studio Glace14 Paris 14e",
    description:
      "Planifiez votre session photo, vidéo, cyclorama ou audio en ligne via Calendly. Tarifs transparents dès 10€ HT/h, confirmation sous 24h.",
    url: PAGE_URL,
    siteName: "Studio Glace14",
    images: [
      {
        url: "/images/studio-hero-hd.jpg",
        width: 2560,
        height: 1706,
        alt: "Réservation Studio Glace14 Paris 14e",
        type: "image/jpeg",
      },
    ],
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Réserver le Studio | Studio Glace14 Paris 14e",
    description:
      "Salle 1 Photo/Vidéo (60€ HT/h), Cyclorama 3 faces (50€ HT/h) et Salle 2 audio (10€ HT/h). Réservation en ligne.",
    images: ["/images/studio-hero-hd.jpg"],
  },
}

const bookingStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Réserver le Studio Photo, Vidéo & Audio | Studio Glace14 Paris",
      description:
        "Réservation en ligne des espaces Salle 1 (Photo/Vidéo & Cyclorama 3 faces) et Salle 2 (production insonorisée) au Studio Glace14, Paris 14e.",
      inLanguage: "fr-FR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#studio` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Réserver", item: PAGE_URL },
      ],
    },
  ],
}

export default function BookingLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookingStructuredData) }}
      />
      {children}
    </>
  )
}
