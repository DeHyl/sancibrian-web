import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { languageAlternates, pick, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import CabinClient from "./CabinClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  const title = pick(locale, {
    en: `${dict.cabin.title} — Suite Steps from Playa Bonita, Sapzurro | Cabaña Sancibrian`,
    es: `${dict.cabin.title} — Suite a Pasos de Playa Bonita, Sapzurro | Cabaña Sancibrian`,
    fr: `${dict.cabin.title} : suite à quelques pas de Playa Bonita, Sapzurro | Cabaña Sancibrian`,
    de: `${dict.cabin.title}: Suite nahe der Playa Bonita, Sapzurro | Cabaña Sancibrian`,
  });

  const description = pick(locale, {
    en: "40m² suite steps from Playa Bonita in Sapzurro, Colombia. Starlink WiFi, 24/7 electricity, outdoor herbal bathtub, Netflix and Alexa.",
    es: "Suite de 40m² a pocos pasos de Playa Bonita en Sapzurro, Colombia. WiFi Starlink, electricidad 24/7, bañera exterior de hierbas, Netflix y Alexa.",
    fr: "Suite de 40 m² à quelques pas de Playa Bonita, à Sapzurro, en Colombie. WiFi Starlink, électricité 24h/24, bain extérieur aux herbes, Netflix et Alexa.",
    de: "40 m² große Suite, wenige Schritte von der Playa Bonita in Sapzurro, Kolumbien. Starlink-WLAN, Strom rund um die Uhr, Kräuterbad im Freien, Netflix und Alexa.",
  });

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/cabin`,
      languages: languageAlternates("/cabin"),
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_CONFIG.url}/${locale}/cabin`,
      images: [
        {
          url: `${SITE_CONFIG.url}/images/cabin/facade-front.jpg`,
          width: 1200,
          height: 630,
          alt: dict.cabin.title,
        },
      ],
    },
  };
}

export default function CabinPage() {
  return <CabinClient />;
}
