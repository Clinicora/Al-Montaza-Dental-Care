import type { L10n } from "../i18n/types";

export const clinic = {
  name: "Al-Montaza Dental Care",
  arName: "المنتزه لطب الأسنان",
  shortName: "Al-Montaza",
  phoneDisplay: "010 98913141",
  facebook: "https://www.facebook.com/AlmontazaDentalCare/",
  googleReviewsUrl: "https://g.page/r/CZFOrp_wXty3EAE/review",
  website: "https://almontazadent.com/",
  mapsQuery: "31.2788247, 30.0132663",
  coordinates: { lat: 31.2788247, lng: 30.0132663 },
  address: {
    en: "Al-Montaza Dental Care, Alexandria. Open the map for the clinic's exact location.",
    ar: "المنتزه لطب الأسنان، الإسكندرية. افتح الخريطة للوصول إلى موقع العيادة بدقة.",
  } satisfies L10n,
  whatsappMessage: {
    en: "Hello Al-Montaza Dental Care, I would like to ask about booking an appointment.",
    ar: "مرحباً المنتزه لطب الأسنان، أود الاستفسار عن حجز موعد.",
  } satisfies L10n,
} as const;

export const mapsEmbedUrl =
  "https://www.google.com/maps?q=31.2788247,30.0132663&z=16&output=embed";
export const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`;
