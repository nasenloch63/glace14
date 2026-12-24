import type { Metadata } from "next"
import HomeClient from "@/components/home-client"

const SITE_URL = "https://www.glace14.com"

export const metadata: Metadata = {
  title: {
    absolute: "Studio Glace14 | Studio Photo, Vidéo & Audio Paris 14e",
  },
  description:
    "Studio Glace14 à Paris 14e (Denfert-Rochereau) : 100 m² modulables avec cyclorama 3 faces, éclairage Arri/Nanlite et salle audio insonorisée. Dès 10€ HT/h.",
  alternates: {
    canonical: "/",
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
        alt: "Studio Glace14 Paris — Plateau photo cyclorama 3 faces et salle de production audio",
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
      "100 m² à Paris 14e : cyclorama 3 faces, éclairage Arri/Nanlite/Godox et salle audio insonorisée. Réservation en ligne dès 10€ HT/h.",
    images: ["/images/studio-hero-hd.jpg"],
  },
}

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Studio Glace14 | Studio Photo, Vidéo & Audio Paris 14e",
      description:
        "Espace créatif de 96,76 m² au cœur de Paris 14e (Denfert-Rochereau) pour la production photo, vidéo, audio, podcast et post-production.",
      inLanguage: "fr-FR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#studio` },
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
            text: "Studio Glace14 est situé au 15 Avenue du Général Leclerc, 75014 Paris (quartier Denfert-Rochereau), au cœur de Paris et facilement accessible en métro (lignes 4 et 6) et RER B.",
          },
        },
        {
          "@type": "Question",
          name: "Quels espaces sont disponibles au Studio Glace14 ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Le studio offre 96,76 m² (5,9 × 16,4 m) répartis en deux espaces : la Salle 1 de 75 m² dédiée à la photographie et à la vidéo avec un cyclorama blanc 3 faces de 20 m² (4,5 × 4,2 m, hauteur 2,5 m), et la Salle 2 de 25 m² insonorisée et occultée pour l'audio, le podcast, le streaming et la post-production.",
          },
        },
        {
          "@type": "Question",
          name: "Quels sont les tarifs horaires du Studio Glace14 ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Les tarifs HT sont : Production Photo / Vidéo (Salle 1 & Loge) à 60€ HT/h (2h à 24h), Salle 1 Cyclorama 3 Faces à 50€ HT/h (2h à 24h), et Salle 2 de production insonorisée à 10€ HT/h (1h à 24h).",
          },
        },
        {
          "@type": "Question",
          name: "Quel matériel photo et éclairage est inclus au studio ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Le studio dispose notamment de 1x Arri 1000W HMI Tungstène, 2x Nanlite FS-300-C, 1x Nanlite FS-300-B, 4x Nanlite Pavotube II 15C, 4x panneaux LED Neewer LP-60-C, 2x flashs Godox SK400 & SK300, pieds C/Manfrotto, beauty dish, barn doors, interface d'éclairage sur tablette et 15 couleurs de fonds papier Colorama en stock.",
          },
        },
        {
          "@type": "Question",
          name: "Comment réserver une session au Studio Glace14 ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "La réservation se fait en ligne via Calendly sur https://www.glace14.com/booking, avec confirmation par e-mail sous 24 heures. Contact direct : +33 6 48 13 38 31 ou simon@glace14.com.",
          },
        },
      ],
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <HomeClient />
    </>
  )
}
