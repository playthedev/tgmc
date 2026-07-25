import { catalogCount } from "./catalog";

export const business = {
  legalName: "The General Materials Corporation",
  shortName: "TGMC",
  tagline: "Water Softeners, Filtration & Pumping Systems",
  city: "Bengaluru",
  phoneDisplay: "+91 80482 03826",
  phoneE164: "918048203826",
  gst: "29AFYPL7766H2ZC",
  addressLine1: "The General Materials Corporation",
  addressLine2: "Bengaluru, Karnataka, India",
  logoUrl:
    "https://5.imimg.com/data5/SELLER/Logo/2023/2/GU/MC/QA/123133381/tgmc-new.jpg",
  indiamartUrl: "https://www.indiamart.com/thegeneralmaterials-corporation/",
  establishedYear: 2021,
  legalStatus: "Proprietorship",
  natureOfBusiness: "Trader — Retailer & Installer",
  teamSize: "Up to 10 people",
  ceo: "V. Lokeshappa",
  banker: "Canara Bank",
  rating: 4.4,
  reviewCount: 7,
  brands: [
    "Zero B",
    "Grundfos",
    "TATA",
    "NGS",
    "Solarizer",
    "Ion Exchange",
    "Supreme",
    "Garware",
  ],
  hours: [
    { day: "Monday – Saturday", time: "9:30 AM – 7:00 PM" },
    { day: "Sunday", time: "By appointment (service calls only)" },
  ],
  serviceAreas: [
    "Whitefield",
    "Marathahalli",
    "Sarjapur Road",
    "HSR Layout",
    "Koramangala",
    "Electronic City",
    "Bannerghatta Road",
    "JP Nagar",
    "Jayanagar",
    "Indiranagar",
    "Hebbal",
    "Yelahanka",
    "Rajajinagar",
    "Malleshwaram",
    "Kanakapura Road",
  ],
  stats: [
    { value: 5, suffix: "+", label: "Years in business", decimals: 0 },
    { value: 4.4, suffix: "★", label: "IndiaMART rating", decimals: 1 },
    { value: catalogCount, suffix: "", label: "Models in stock", decimals: 0 },
    { value: 24, suffix: "hr", label: "Service response window", decimals: 0 },
  ],
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Bengaluru,Karnataka&output=embed",
} as const;

export function waLink(message: string): string {
  return `https://wa.me/${business.phoneE164}?text=${encodeURIComponent(message)}`;
}

export function telLink(): string {
  return `tel:+${business.phoneE164}`;
}
