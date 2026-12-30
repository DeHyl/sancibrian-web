import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { languageAlternates, pick, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import ContactClient from "./ContactClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  const title = pick(locale, {
    en: "Book Your Stay & Contact Us | Cabaña Sancibrian Sapzurro",
    es: "Reserva y Contáctanos | Cabaña Sancibrian Sapzurro",
    fr: "Réserver et nous contacter | Cabaña Sancibrian Sapzurro",
    de: "Buchen und Kontakt | Cabaña Sancibrian Sapzurro",
  });

  const description = pick(locale, {
    en: "Contact us via WhatsApp, email, Airbnb or Booking.com. We respond fast and help you plan your perfect stay in Sapzurro, Colombia.",
    es: "Contáctanos por WhatsApp, email, Airbnb o Booking.com. Respondemos rápido y te ayudamos a planear tu estadía perfecta en Sapzurro, Colombia.",
    fr: "Contactez-nous par WhatsApp, e-mail, Airbnb ou Booking.com. Nous répondons vite et vous aidons à préparer votre séjour à Sapzurro, en Colombie.",
    de: "Kontaktieren Sie uns per WhatsApp, E-Mail, Airbnb oder Booking.com. Wir antworten schnell und helfen Ihnen, Ihren Aufenthalt in Sapzurro, Kolumbien, zu planen.",
  });

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: languageAlternates("/contact"),
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_CONFIG.url}/${locale}/contact`,
      images: [
        {
          url: `${SITE_CONFIG.url}/images/hero/hero-1.jpg`,
          width: 1200,
          height: 630,
          alt: dict.contact.heroTitle,
        },
      ],
    },
  };
}

export default function ContactPage() {
  return <ContactClient />;
}
