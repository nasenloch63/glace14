import React from "react"
import type { Metadata, Viewport } from "next"
import { Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/contexts/language-context"
import { DissolveToastHost } from "@/components/dissolve-toast"
import "./globals.css"

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
})

const SITE_URL = "https://www.glace14.com"
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=15+Avenue+du+G%C3%A9n%C3%A9ral+Leclerc,+75014+Paris,+France"

export const metadata: Metadata = {
  title: {
    default: "Studio Glace14 | Studio Photo, Vidéo & Audio Paris 14e",
    template: "%s | Studio Glace14 Paris",
  },
  description:
    "Studio Glace14 à Paris 14e (Denfert-Rochereau) : 100 m² modulables avec cyclorama 3 faces, éclairage Arri/Nanlite et salle audio insonorisée. Dès 10€ HT/h.",
  metadataBase: new URL(SITE_URL),
  applicationName: "Studio Glace14",

  verification: {
    google: "kUnAjlcmUHE6A9oflRtkw11NHIKgirP2uKcxf8q58nQ",
  },

  openGraph: {
    title: "Studio Glace14 | Studio Photo, Vidéo & Audio Paris 14e",
    description:
      "Espace créatif de 96,76 m² à Paris 14e : plateau photo/vidéo 75 m² avec cyclorama 3 faces (dès 50€ HT/h) et salle de production insonorisée 25 m² (10€ HT/h).",
    url: SITE_URL,
    siteName: "Studio Glace14",
    images: [
      {
        url: "/images/studio-hero-hd.jpg",
        width: 2560,
        height: 1706,
        alt: "Studio Glace14 Paris — Plateau photo cyclorama 3 faces et studio de production audio",
        type: "image/jpeg",
      },
      {
        url: "/og-image.png",
        width: 1456,
        height: 816,
        alt: "Studio Glace14 — Studio Créatif Paris 14e",
        type: "image/png",
      },
    ],
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Studio Glace14 | Studio Photo, Vidéo & Audio Paris 14e",
    description:
      "Studio créatif de 100 m² à Paris 14e : cyclorama 3 faces, éclairage Arri/Nanlite/Godox piloté par tablette et salle audio insonorisée. Réservation en ligne.",
    images: ["/images/studio-hero-hd.jpg"],
    site: "@glace14studio",
    creator: "@glace14studio",
  },

  icons: {
    icon: [
      { url: "/favicon.ico?v=4", sizes: "any" },
      { url: "/icon.svg?v=4", type: "image/svg+xml" },
      { url: "/favicon-32x32.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=4", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png?v=4", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico?v=4" }],
  },

  keywords: [
    "studio photo Paris",
    "studio photo Paris 14",
    "location studio photo Paris centre",
    "studio cyclorama Paris",
    "studio d'enregistrement Paris",
    "studio musique Paris",
    "enregistrement voix Paris",
    "studio mixage mastering Paris",
    "studio podcast Paris",
    "studio vidéo Paris",
    "tournage clip Paris",
    "location studio créatif Paris",
    "Paris photo studio rental",
    "Paris music recording studio",
    "cyclorama studio central Paris",
    "audio recording studio Paris 14",
    "Studio Glace14",
    "glace14 Paris",
    "15 Avenue du Général Leclerc Paris",
  ],
  authors: [{ name: "Studio Glace14", url: SITE_URL }],
  creator: "Studio Glace14",
  publisher: "Studio Glace14",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  other: {
    "geo.region": "FR-75",
    "geo.placename": "Paris 14e, Denfert-Rochereau",
    "geo.position": "48.8327;2.3316",
    ICBM: "48.8327, 2.3316",
  },
  category: "creative studio, photography, music recording, video production",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${SITE_URL}/#studio`,
      name: "Studio Glace14",
      alternateName: ["glace14", "Studio Glace 14 Paris"],
      url: SITE_URL,
      hasMap: MAPS_URL,
      image: [
        `${SITE_URL}/images/studio-hero-hd.jpg`,
        `${SITE_URL}/og-image.png`,
        `${SITE_URL}/images/floor-plan.jpeg`,
      ],
      logo: `${SITE_URL}/images/logo-mark.png`,
      description:
        "Studio Glace14 est un espace créatif professionnel de 96,76 m² (100 m²) situé au cœur de Paris (14e arrondissement, Denfert-Rochereau). Il réunit la Salle 1 (plateau photo/vidéo 75 m² avec cyclorama blanc 3 faces de 20 m², éclairage Arri/Nanlite/Godox piloté par tablette) et la Salle 2 (studio de production insonorisé et occulté de 25 m² pour audio, podcast, streaming et post-production).",
      telephone: "+33648133831",
      email: "simon@glace14.com",
      priceRange: "10€–60€ HT/h",
      currenciesAccepted: "EUR",
      address: {
        "@type": "PostalAddress",
        streetAddress: "15 Avenue du Général Leclerc",
        addressLocality: "Paris",
        addressRegion: "Île-de-France",
        postalCode: "75014",
        addressCountry: "FR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 48.8327,
        longitude: 2.3316,
      },
      areaServed: [
        { "@type": "City", name: "Paris" },
        { "@type": "AdministrativeArea", name: "Paris 14e" },
        { "@type": "AdministrativeArea", name: "Île-de-France" },
      ],
      sameAs: ["https://instagram.com/glace14studio"],
      knowsAbout: [
        "Photographie professionnelle",
        "Location studio photo avec cyclorama 3 faces",
        "Enregistrement audio et podcast",
        "Production musicale, streaming et post-production",
        "Production vidéo et tournage de clips à Paris",
      ],
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Plateau principal 75 m² (5,9 × 16,4 m)", value: true },
        { "@type": "LocationFeatureSpecification", name: "Cyclorama blanc 3 faces (20 m², 4,5 × 4,2 m, hauteur 2,5 m)", value: true },
        { "@type": "LocationFeatureSpecification", name: "Salle 2 insonorisée et occultée (25 m²) avec 2 postes de travail", value: true },
        { "@type": "LocationFeatureSpecification", name: "Éclairage Arri 1000W, Nanlite FS-300-C/B, Pavotube II 15C, Neewer LP-60-C, Godox SK400/SK300", value: true },
        { "@type": "LocationFeatureSpecification", name: "Interface d'éclairage pilotée par tablette", value: true },
        { "@type": "LocationFeatureSpecification", name: "Fonds papier Colorama (15 couleurs en stock), rideaux noir et vert chromakey", value: true },
        { "@type": "LocationFeatureSpecification", name: "Station de maquillage, loge dédiée et 4 portants (30 cintres)", value: true },
        { "@type": "LocationFeatureSpecification", name: "Machine à expresso, réfrigérateur, système audio Bose et traiteur sur demande", value: true },
      ],
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/booking`,
          inLanguage: ["fr-FR", "en-US"],
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        result: {
          "@type": "Reservation",
          name: "Réservation de session au Studio Glace14",
        },
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations Studio Glace14 Paris",
        itemListElement: [
          {
            "@type": "Offer",
            url: `${SITE_URL}/booking`,
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: 60,
              priceCurrency: "EUR",
              unitCode: "HUR",
              unitText: "heure",
              valueAddedTaxIncluded: false,
            },
            itemOffered: {
              "@type": "Service",
              name: "Production Photo / Vidéo (Salle 1 & Loge)",
              serviceType: "Photography & Video Studio Rental",
              areaServed: "Paris",
              description:
                "Plateau photo et vidéo de 75 m² avec loge dédiée, éclairage professionnel Arri/Nanlite/Godox piloté par tablette, fonds Colorama (15 couleurs), fond noir et fond vert chromakey. Durée : 2h à 24h.",
            },
          },
          {
            "@type": "Offer",
            url: `${SITE_URL}/booking`,
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: 50,
              priceCurrency: "EUR",
              unitCode: "HUR",
              unitText: "heure",
              valueAddedTaxIncluded: false,
            },
            itemOffered: {
              "@type": "Service",
              name: "Salle 1 — Cyclorama 3 Faces (20 m²)",
              serviceType: "Cyclorama Studio Rental",
              areaServed: "Paris",
              description:
                "Espace cyclorama blanc 3 faces (4,5 × 4,2 m, hauteur 2,5 m) pour shootings produits, portraits et tournages vidéo. Durée : 2h à 24h.",
            },
          },
          {
            "@type": "Offer",
            url: `${SITE_URL}/booking`,
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: 10,
              priceCurrency: "EUR",
              unitCode: "HUR",
              unitText: "heure",
              valueAddedTaxIncluded: false,
            },
            itemOffered: {
              "@type": "Service",
              name: "Salle 2 — Salle de Production Insonorisée (25 m²)",
              serviceType: "Audio & Production Studio Rental",
              areaServed: "Paris",
              description:
                "Salle insonorisée et occultée de 25 m² avec deux postes de travail dédiés pour enregistrement audio, podcast, streaming et post-production. Durée : 1h à 24h.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Studio Glace14",
      inLanguage: ["fr-FR", "en-US"],
      publisher: { "@id": `${SITE_URL}/#studio` },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={geistMono.variable}>
      <body className="font-sans antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          {children}
          <DissolveToastHost />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
