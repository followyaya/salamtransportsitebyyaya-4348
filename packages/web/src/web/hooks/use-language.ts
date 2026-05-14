import { createContext, useContext } from "react";

export type Lang = "fr" | "en";

export const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({ lang: "fr", setLang: () => {} });

export function useLanguage() {
  return useContext(LanguageContext);
}

type TranslationKey =
  | "nav.home"
  | "nav.about"
  | "nav.services"
  | "nav.fleet"
  | "nav.routes"
  | "nav.contact"
  | "hero.tagline"
  | "hero.subtitle"
  | "hero.cta"
  | "hero.learnMore"
  | "stats.transport"
  | "stats.days"
  | "stats.hours"
  | "stats.rates"
  | "about.label"
  | "about.title"
  | "about.p1"
  | "about.p2"
  | "about.motto"
  | "services.label"
  | "services.title"
  | "services.subtitle"
  | "services.safety"
  | "services.safetyDesc"
  | "services.comfort"
  | "services.comfortDesc"
  | "services.wifi"
  | "services.wifiDesc"
  | "services.luggage"
  | "services.luggageDesc"
  | "services.ac"
  | "services.acDesc"
  | "services.schedule"
  | "services.scheduleDesc"
  | "fleet.label"
  | "fleet.title"
  | "fleet.subtitle"
  | "routes.label"
  | "routes.title"
  | "routes.subtitle"
  | "routes.daily"
  | "routes.departure"
  | "testimonials.label"
  | "testimonials.title"
  | "faq.label"
  | "faq.title"
  | "contact.label"
  | "contact.title"
  | "contact.subtitle"
  | "contact.info"
  | "contact.whatsapp"
  | "contact.commercial"
  | "contact.email"
  | "footer.rights"
  | "footer.tagline";

const translations: Record<Lang, Record<TranslationKey, string>> = {
  fr: {
    "nav.home": "Accueil",
    "nav.about": "À Propos",
    "nav.services": "Services",
    "nav.fleet": "Notre Flotte",
    "nav.routes": "Destinations",
    "nav.contact": "Contact",
    "hero.tagline": "VOYAGER N'A JAMAIS ÉTÉ AUSSI AGRÉABLE",
    "hero.subtitle":
      "Nous mettons tout en œuvre pour que nos clients puissent voyager dans le confort et la tranquillité. Tout cela avec un rapport qualité prix imbattable.",
    "hero.cta": "Appelez Maintenant",
    "hero.learnMore": "En savoir plus",
    "stats.transport": "Transport\nInter Urbain",
    "stats.days": "Jours\n7J/7",
    "stats.hours": "Horaires\n24H/24",
    "stats.rates": "Tarifs\nImbattables",
    "about.label": "À PROPOS",
    "about.title": "Les meilleurs voyages commencent ici !",
    "about.p1":
      "Salam Transports est une société créée en 2016 par les fils de la diaspora venus investir dans leur pays d'origine, le Sénégal. Notre mission est d'offrir aux Sénégalais un transport longue distance de qualité à un tarif abordable et de participer à notre échelle au désenclavement du pays.",
    "about.p2":
      "La famille est originaire de Tambacounda, c'est naturellement à Tambacounda que la société commence son activité avec pour destination DAKAR. D'autres destinations suivront par la suite.",
    "about.motto": "Ensemble « Salam Thi kao Thi kanam »",
    "services.label": "NOS SERVICES",
    "services.title": "Pourquoi faire appel à nous ?",
    "services.subtitle":
      "À bord de nos bus, nous mettons un point d'honneur sur la sécurité et le confort de nos passagers.",
    "services.safety": "Sécurité",
    "services.safetyDesc":
      "Conducteurs professionnels, véhicules régulièrement contrôlés et entretenus pour votre sécurité.",
    "services.comfort": "Confort",
    "services.comfortDesc":
      "Sièges inclinables, espace pour les jambes et ambiance agréable pour un voyage serein.",
    "services.wifi": "Wi-Fi Gratuit",
    "services.wifiDesc":
      "Restez connecté pendant votre trajet grâce à notre Wi-Fi haut débit à bord.",
    "services.luggage": "Bagages",
    "services.luggageDesc":
      "Espace de rangement généreux pour tous vos bagages en toute sécurité.",
    "services.ac": "Climatisation",
    "services.acDesc":
      "Voyagez dans une température idéale grâce à notre système de climatisation performant.",
    "services.schedule": "Ponctualité",
    "services.scheduleDesc":
      "Des départs réguliers et ponctuels pour respecter votre emploi du temps.",
    "fleet.label": "NOTRE FLOTTE",
    "fleet.title": "Des véhicules modernes et confortables",
    "fleet.subtitle":
      "Notre flotte de bus de dernière génération vous garantit un voyage premium.",
    "routes.label": "DESTINATIONS",
    "routes.title": "Nos Itinéraires",
    "routes.subtitle": "Nous connectons les principales villes du Sénégal.",
    "routes.daily": "Quotidien",
    "routes.departure": "Départs",
    "testimonials.label": "TÉMOIGNAGES",
    "testimonials.title": "Ce que disent nos voyageurs",
    "faq.label": "FAQ",
    "faq.title": "Questions Fréquentes",
    "contact.label": "CONTACT",
    "contact.title": "Contactez-nous",
    "contact.subtitle":
      "Pour toute information ou réservation, n'hésitez pas à nous contacter.",
    "contact.info": "Infos et réservations",
    "contact.whatsapp": "Service réclamations WhatsApp",
    "contact.commercial": "Service commercial",
    "contact.email": "Email",
    "footer.rights": "Tous droits réservés.",
    "footer.tagline": "Voyager n'a jamais été aussi agréable",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.fleet": "Our Fleet",
    "nav.routes": "Destinations",
    "nav.contact": "Contact",
    "hero.tagline": "TRAVEL HAS NEVER BEEN THIS COMFORTABLE",
    "hero.subtitle":
      "We do everything to ensure our customers travel in comfort and peace of mind. All at an unbeatable price-quality ratio.",
    "hero.cta": "Call Now",
    "hero.learnMore": "Learn more",
    "stats.transport": "Inter-Urban\nTransport",
    "stats.days": "Days\n7/7",
    "stats.hours": "Hours\n24/24",
    "stats.rates": "Unbeatable\nRates",
    "about.label": "ABOUT US",
    "about.title": "The best journeys start here!",
    "about.p1":
      "Salam Transports is a company founded in 2016 by sons of the diaspora who came to invest in their country of origin, Senegal. Our mission is to offer Senegalese quality long-distance transport at an affordable price and contribute to opening up the country.",
    "about.p2":
      "The family originates from Tambacounda, so it was naturally in Tambacounda that the company started its operations with Dakar as the destination. Other destinations followed thereafter.",
    "about.motto": "Together « Salam Thi kao Thi kanam »",
    "services.label": "OUR SERVICES",
    "services.title": "Why choose us?",
    "services.subtitle":
      "On board our buses, we place great emphasis on the safety and comfort of our passengers.",
    "services.safety": "Safety",
    "services.safetyDesc":
      "Professional drivers, regularly inspected and maintained vehicles for your safety.",
    "services.comfort": "Comfort",
    "services.comfortDesc":
      "Reclining seats, legroom, and a pleasant atmosphere for a serene journey.",
    "services.wifi": "Free Wi-Fi",
    "services.wifiDesc":
      "Stay connected during your trip with our high-speed onboard Wi-Fi.",
    "services.luggage": "Luggage",
    "services.luggageDesc":
      "Generous storage space for all your luggage in complete safety.",
    "services.ac": "Air Conditioning",
    "services.acDesc":
      "Travel at the perfect temperature with our high-performance air conditioning.",
    "services.schedule": "Punctuality",
    "services.scheduleDesc":
      "Regular and punctual departures to respect your schedule.",
    "fleet.label": "OUR FLEET",
    "fleet.title": "Modern and comfortable vehicles",
    "fleet.subtitle":
      "Our fleet of next-generation buses guarantees you a premium journey.",
    "routes.label": "DESTINATIONS",
    "routes.title": "Our Routes",
    "routes.subtitle": "We connect the main cities of Senegal.",
    "routes.daily": "Daily",
    "routes.departure": "Departures",
    "testimonials.label": "TESTIMONIALS",
    "testimonials.title": "What our travelers say",
    "faq.label": "FAQ",
    "faq.title": "Frequently Asked Questions",
    "contact.label": "CONTACT",
    "contact.title": "Contact Us",
    "contact.subtitle":
      "For any information or reservation, don't hesitate to contact us.",
    "contact.info": "Info & reservations",
    "contact.whatsapp": "Claims service WhatsApp",
    "contact.commercial": "Sales department",
    "contact.email": "Email",
    "footer.rights": "All rights reserved.",
    "footer.tagline": "Travel has never been this comfortable",
  },
};

export function t(key: TranslationKey, lang: Lang): string {
  return translations[lang][key] || key;
}
