import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { languageAlternates, pick, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import ActivitiesClient from "./ActivitiesClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  const title = pick(locale, {
    en: "Things to Do in Sapzurro — Activities & Adventures | Cabaña Sancibrian",
    es: "Qué Hacer en Sapzurro — Actividades y Aventuras | Cabaña Sancibrian",
    fr: "Que faire à Sapzurro : activités et aventures | Cabaña Sancibrian",
    de: "Aktivitäten in Sapzurro: Touren und Abenteuer | Cabaña Sancibrian",
  });

  const description = dict.activities.intro;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/activities`,
      languages: languageAlternates("/activities"),
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_CONFIG.url}/${locale}/activities`,
      images: [
        {
          url: `${SITE_CONFIG.url}/images/sapzurro/aerial-border.jpg`,
          width: 1200,
          height: 630,
          alt: dict.activities.heroTitle,
        },
      ],
    },
  };
}

export default function ActivitiesPage() {
  return <ActivitiesClient />;
}
