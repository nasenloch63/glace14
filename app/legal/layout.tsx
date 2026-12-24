import React from "react"
import type { Metadata } from "next"

const SITE_URL = "https://www.glace14.com"
const PAGE_URL = `${SITE_URL}/legal`

export const metadata: Metadata = {
  title: "Mentions Légales & Confidentialité",
  description:
    "Mentions légales, coordonnées, hébergement et politique de confidentialité de Studio Glace14, 15 Avenue du Général Leclerc, 75014 Paris.",
  alternates: {
    canonical: "/legal",
  },
  openGraph: {
    title: "Mentions Légales & Confidentialité | Studio Glace14 Paris",
    description:
      "Informations légales, contact et déclaration de confidentialité de Studio Glace14 (Paris 14e).",
    url: PAGE_URL,
    siteName: "Studio Glace14",
    images: [
      {
        url: "/images/studio-hero-hd.jpg",
        width: 2560,
        height: 1706,
        alt: "Mentions légales Studio Glace14 Paris",
        type: "image/jpeg",
      },
    ],
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentions Légales & Confidentialité | Studio Glace14 Paris",
    description:
      "Informations légales et déclaration de confidentialité de Studio Glace14 à Paris 14e.",
    images: ["/images/studio-hero-hd.jpg"],
  },
}

const legalStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Mentions Légales & Confidentialité | Studio Glace14 Paris",
      inLanguage: "fr-FR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#studio` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Mentions Légales", item: PAGE_URL },
      ],
    },
  ],
}

export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(legalStructuredData) }}
      />
      {children}
    </>
  )
}
