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

export const metadata: Metadata = {
  title: {
    default: "Studio Glace14 | Studio Photo, Vidéo & Enregistrement Musique Paris Centre",
    template: "%s | Studio Glace14 Paris",
  },
  description:
    "Studio Glace14 au cœur de Paris (14e, Denfert-Rochereau) : 100 m² modulables pour la photographie (cyclorama 3 faces), la production vidéo et l'enregistrement musique, voix & podcast. Réservation en ligne.",
  metadataBase: new URL(SITE_URL),
  applicationName: "Studio Glace14",

  alternates: {
    canonical: "/",
    languages: {
      "fr-FR": "/",
      "en-US": "/?lang=en",
      "x-default": "/",
    },
  },

  openGraph: {
    title: "Studio Glace14 | Studio Photo, Vidéo & Musique au Cœur de Paris",
    description:
      "Espace créatif de 100 m² à Paris 14e : plateau photo/vidéo 75 m² avec cyclorama 3 faces + studio d'enregistrement musique, mixage & podcast 25 m² traité acoustiquement.",
    url: SITE_URL,
    siteName: "Studio Glace14",
    images: [
      {
        url: "/images/studio-hero-hd.jpg",
        width: 2560,
        height: 1706,
        alt: "Studio Glace14 Paris — Plateau photo cyclorama 3 faces et studio d'enregistrement musique",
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
    title: "Studio Glace14 | Studio Photo, Vidéo & Musique Paris Centre",
    description:
      "100 m² à Paris 14e : studio photo avec cyclorama 3 faces, éclairage pro piloté par tablette et studio d'enregistrement musique & podcast traité acoustiquement.",
    images: ["/images/studio-hero-hd.jpg"],
    site: "@glace14studio",
    creator: "@glace14studio",
  },

  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/icon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png?v=3", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico?v=3" }],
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
      image: [
        `${SITE_URL}/images/studio-hero-hd.jpg`,
        `${SITE_URL}/og-image.png`,
        `${SITE_URL}/images/floor-plan.jpeg`,
      ],
      logo: `${SITE_URL}/images/logo-mark.png`,
      description:
        "Studio Glace14 est un espace créatif professionnel de 100 m² (96,76 m²) situé au cœur de Paris (14e arrondissement, Denfert-Rochereau). Il réunit un plateau photo et vidéo de 75 m² équipé d'un cyclorama 3 faces et d'éclairages pilotés par tablette, ainsi qu'un studio d'enregistrement musique, voix, mixage et podcast de 25 m² traité acoustiquement.",
      telephone: "+33648133831",
      email: "simon@glace14.com",
      priceRange: "€€",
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
        "Enregistrement musique et voix",
        "Production musicale, mixage et mastering",
        "Production podcast et voix-off",
        "Production vidéo et tournage de clips à Paris",
      ],
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Plateau principal 75 m²", value: true },
        { "@type": "LocationFeatureSpecification", name: "Cyclorama blanc 3 faces (20 m²)", value: true },
        { "@type": "LocationFeatureSpecification", name: "Studio musique & audio traité acoustiquement (25 m²)", value: true },
        { "@type": "LocationFeatureSpecification", name: "Éclairage professionnel piloté par tablette", value: true },
        { "@type": "LocationFeatureSpecification", name: "Fonds Colorama, fond noir et fond vert chromakey", value: true },
        { "@type": "LocationFeatureSpecification", name: "Espace maquillage, stylisme & détente", value: true },
        { "@type": "LocationFeatureSpecification", name: "Wi-Fi fibre haut débit & machine espresso", value: true },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations Studio Glace14 Paris",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Location Studio Photo & Cyclorama 3 Faces (Paris Centre)",
              serviceType: "Photography Studio Rental",
              areaServed: "Paris",
              description:
                "Plateau photo et vidéo de 75 m² avec cyclorama 3 faces, éclairage professionnel piloté par tablette, fonds colorama, noir et vert chromakey.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Studio d'Enregistrement Musique, Voix & Podcast (Paris 14e)",
              serviceType: "Music & Audio Recording Studio",
              areaServed: "Paris",
              description:
                "Salle audio de 25 m² isolée et traitée acoustiquement pour l'enregistrement musical, prise de voix, production, mixage, mastering et podcast.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Production Vidéo, Clips & Shooting Commercial",
              serviceType: "Video Production Studio",
              areaServed: "Paris",
              description:
                "Tournage de clips musicaux, publicités, interviews et contenus digitaux dans un espace modulable de 100 m² à Paris 14e.",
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
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Où se situe Studio Glace14 à Paris ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Studio Glace14 est situé au 15 Avenue du Général Leclerc, 75014 Paris (quartier Denfert-Rochereau / Montparnasse), au cœur de Paris et facilement accessible en métro et RER B.",
          },
        },
        {
          "@type": "Question",
          name: "Quels espaces sont disponibles au Studio Glace14 ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Le studio offre 100 m² (96,76 m²) répartis en deux espaces complémentaires : la Salle 1 de 75 m² dédiée à la photographie et à la vidéo avec un cyclorama blanc 3 faces de 20 m², et la Salle 2 de 25 m² traitée acoustiquement pour l'enregistrement musical, la prise de voix, le mixage et le podcast.",
          },
        },
        {
          "@type": "Question",
          name: "Peut-on enregistrer de la musique ou un podcast au Studio Glace14 ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. La Salle 2 est un studio audio de 25 m² entièrement traité acoustiquement, conçu pour l'enregistrement musical, les sessions voix, la production audio, le mixage, le mastering et l'enregistrement de podcasts.",
          },
        },
        {
          "@type": "Question",
          name: "Comment réserver une session photo, vidéo ou musique au Studio Glace14 ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "La réservation se fait directement en ligne sur https://www.glace14.com/booking ou par téléphone au +33 6 48 13 38 31 et par e-mail à simon@glace14.com.",
          },
        },
      ],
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
