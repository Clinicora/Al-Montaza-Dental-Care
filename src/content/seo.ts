import type { L10n } from "../i18n/types";
import type { Service } from "./services";

export const seo = {
  home: {
    title: {
      ar: "المنتزه لطب الأسنان | زراعة الأسنان في الإسكندرية",
      en: "Al-Montaza Dental Care | Dental Implants in Alexandria",
    },
    description: {
      ar: "المنتزه لطب الأسنان في الإسكندرية: زراعة الأسنان وتأهيل الفك الكامل بأحدث التكنولوجيا الرقمية مع د. محمود عطية، ماجستير التركيبات الثابتة وزراعة الأسنان. تقييم جوجل ٤.٩ من ٤٥٤ مراجعة. تواصل عبر الهاتف أو واتساب.",
      en: "Al-Montaza Dental Care in Alexandria: dental implants and full-arch rehabilitation using the latest digital technology with Dr. Mahmoud Attia, Master's in fixed prosthodontics and dental implants. Google rating 4.9 from 454 reviews. Contact by phone or WhatsApp.",
    },
  },
  about: {
    title: { ar: "عن المنتزه لطب الأسنان | د. محمود عطية", en: "About Al-Montaza Dental Care | Dr. Mahmoud Attia" },
    description: {
      ar: "تعرّف على المنتزه لطب الأسنان في الإسكندرية: د. محمود عطية، ماجستير التركيبات الثابتة وزراعة الأسنان من جامعة الإسكندرية، وفريق طبي متخصص في زراعة الأسنان وتأهيل الفك الكامل.",
      en: "Get to know Al-Montaza Dental Care in Alexandria: Dr. Mahmoud Attia, Master's in fixed prosthodontics and dental implants from Alexandria University, and a specialized team for implants and full-arch rehabilitation.",
    },
  },
  dentists: {
    title: { ar: "أطباؤنا | د. محمود عطية", en: "Our Doctors | Dr. Mahmoud Attia" },
    description: {
      ar: "تعرّف على د. محمود عطية في المنتزه لطب الأسنان بالإسكندرية: ماجستير التركيبات الثابتة وزراعة الأسنان من جامعة الإسكندرية، ومتخصص في زراعة الأسنان وتأهيل الفك الكامل.",
      en: "Meet Dr. Mahmoud Attia at Al-Montaza Dental Care in Alexandria: Master's in fixed prosthodontics and dental implants from Alexandria University, specializing in dental implants and full-arch rehabilitation.",
    },
  },
  services: {
    title: { ar: "خدمات الأسنان | حشو، تنظيف، تيجان وتجميل", en: "Dental Services | Fillings, Cleaning, Crowns & Cosmetic" },
    description: {
      ar: "استكشف خدمات المنتزه لطب الأسنان المتاحة حاليًا: حشو الأسنان، التنظيف العميق، تنظيف الأسنان، تيجان الأسنان، وتجميل الأسنان، مع شرح تعليمي لكل خدمة.",
      en: "Explore the services currently listed at Al-Montaza Dental Care: dental fillings, deep cleaning, dental cleaning, crowns and cosmetic dentistry, each explained clearly.",
    },
  },
  faq: {
    title: { ar: "الأسئلة الشائعة | المنتزه لطب الأسنان", en: "Frequently Asked Questions | Al-Montaza Dental Care" },
    description: {
      ar: "إجابات عن أسئلة المواعيد والعلاجات ورعاية المريض ومعلومات المنتزه لطب الأسنان في الإسكندرية.",
      en: "Answers about appointments, treatments, patient care and Al-Montaza Dental Care in Alexandria.",
    },
  },
  contact: {
    title: { ar: "تواصل معنا | المنتزه لطب الأسنان", en: "Contact Us | Al-Montaza Dental Care" },
    description: {
      ar: "بيانات التواصل مع المنتزه لطب الأسنان في الإسكندرية: هاتف 010 98913141. واتساب وخرائط وروابط فيسبوك ومراجعات جوجل.",
      en: "Contact Al-Montaza Dental Care in Alexandria. Phone 010 98913141. WhatsApp, map, Facebook and Google reviews links.",
    },
  },
  book: {
    title: { ar: "حجز موعد | المنتزه لطب الأسنان", en: "Book an Appointment | Al-Montaza Dental Care" },
    description: {
      ar: "جهّز طلب موعد للمنتزه لطب الأسنان في الإسكندرية عبر رسالة واتساب تتضمن بياناتك، ثم أكد الموعد مع فريق العيادة.",
      en: "Prepare an appointment request for Al-Montaza Dental Care in Alexandria via WhatsApp, then confirm it with the clinic team.",
    },
  },
} satisfies Record<string, { title: L10n; description: L10n }>;

export function serviceSeo(service: Service) {
  return {
    title: {
      ar: `${service.title.ar} | المنتزه لطب الأسنان`,
      en: `${service.title.en} | Al-Montaza Dental Care`,
    } as L10n,
    description: {
      ar: `${service.short.ar} تعرّف على ما يتضمنه العلاج ومن قد يستفيد منه وخطواته العامة في المنتزه لطب الأسنان، الإسكندرية.`,
      en: `${service.short.en} Learn what the treatment involves, who it may suit and the general process at Al-Montaza Dental Care, Alexandria.`,
    } as L10n,
  };
}
