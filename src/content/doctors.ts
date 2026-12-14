import type { L10n } from "../i18n/types";

export interface Doctor {
  id: string;
  name: L10n;
  initials: string;
  tone: "navy" | "blue" | "sky";
  fullNamePending: boolean;
  specialty: L10n;
  bio: L10n;
  qualifications: L10n;
}

/**
 * Only details supplied for Al-Montaza Dental Care are shown.
 * The portrait is a placeholder frame; no unconfirmed credentials are added.
 */
export const doctors: Doctor[] = [
  {
    id: "mahmoud-attia",
    name: { ar: "د. محمود عطية", en: "Dr. Mahmoud Attia" },
    initials: "MA",
    tone: "navy",
    fullNamePending: false,
    specialty: {
      ar: "التركيبات الثابتة وزراعة الأسنان",
      en: "Fixed prosthodontics & dental implants",
    },
    bio: {
      ar: "د. محمود عطية متخصص في زراعة الأسنان وتأهيل الفك الكامل، بحلول دقيقة بأحدث التكنولوجيا الرقمية، ومعه فريق طبي متخصص في كل خطوة.",
      en: "Dr. Mahmoud Attia focuses on dental implants and full-arch rehabilitation, with precise solutions using the latest digital technology — supported by a specialized medical team at every step.",
    },
    qualifications: {
      ar: "ماجستير التركيبات الثابتة وزراعة الأسنان — جامعة الإسكندرية",
      en: "Master's degree in fixed prosthodontics and dental implants — Alexandria University",
    },
  },
];

export const doctorPlaceholders = {
  specialty: {
    ar: "التخصص",
    en: "Specialty",
  },
  bio: {
    ar: "نبذة الطبيب",
    en: "Biography",
  },
  qualifications: {
    ar: "المؤهلات",
    en: "Qualifications",
  },
  photo: {
    ar: "إطار مؤقت قابل للاستبدال بصورة الطبيب الرسمية",
    en: "Placeholder frame — to be replaced with the doctor's official portrait",
  },
  profileBadge: { ar: "الصورة قيد التجهيز", en: "Portrait to follow" },
} satisfies Record<string, L10n>;

export const teamIntro: L10n<string[]> = {
  ar: [
    "يقود المنتزه لطب الأسنان د. محمود عطية، ماجستير التركيبات الثابتة وزراعة الأسنان من جامعة الإسكندرية، ومعه فريق طبي متخصص يرافقك في كل خطوة.",
    "نركز على زراعة الأسنان وتأهيل الفك الكامل بحلول دقيقة بأحدث التكنولوجيا الرقمية، وبشرح واضح لخطة العلاج قبل أن تبدأ.",
  ],
  en: [
    "Al-Montaza Dental Care is led by Dr. Mahmoud Attia, who holds a master's degree in fixed prosthodontics and dental implants from Alexandria University, supported by a specialized medical team at every step.",
    "We focus on dental implants and full-arch rehabilitation with precise solutions using the latest digital technology, and a clear treatment plan explained before you begin.",
  ],
};
