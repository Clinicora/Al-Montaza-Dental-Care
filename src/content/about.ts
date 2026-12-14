import type { L10n } from "../i18n/types";

export const about = {
  eyebrow: { ar: "عن العيادة", en: "About the clinic" },
  title: { ar: "د. محمود عطية وفريق طبي متخصص", en: "Dr. Mahmoud Attia and a specialized medical team" },
  lead: {
    ar: "تعرّف على المنتزه لطب الأسنان: فريق متخصص في زراعة الأسنان وتأهيل الفك الكامل بأحدث التكنولوجيا الرقمية، وبيشرح لك كل خطوة بوضوح.",
    en: "Get to know Al-Montaza Dental Care: a team specialized in dental implants and full-arch rehabilitation using the latest digital technology, with every step explained clearly.",
  },
  image: "/images/clinic-interior.webp",
  imageAlt: {
    ar: "مساحة داخلية لعيادة أسنان بتصميم هادئ — صورة توضيحية",
    en: "Dental clinic interior with a calm design — representative image",
  },
  imageBadge: { ar: "المنتزه لطب الأسنان، الإسكندرية", en: "Al-Montaza Dental Care, Alexandria" },
  intro: {
    eyebrow: { ar: "من نحن", en: "Who we are" },
    title: { ar: "رعاية تبدو بسيطة، لأن التفاصيل مرتبة.", en: "Care that feels simple, because the details are considered." },
    body: {
      ar: [
        "المنتزه لطب الأسنان في الإسكندرية بيقدّم زراعة الأسنان وتأهيل الفك الكامل وعلاج وتجميل الأسنان، بحلول دقيقة بأحدث التكنولوجيا الرقمية. الفكرة واضحة: تفهم اللي بيحصل، وتكون مرتاح في قراراتك.",
        "د. محمود عطية حاصل على ماجستير التركيبات الثابتة وزراعة الأسنان من جامعة الإسكندرية، ومعه فريق طبي متخصص في كل خطوة. تقييم جوجل ٤.٩ من ٤٥٤ مراجعة، و١٠٠٪ ينصحون بنا على فيسبوك.",
      ],
      en: [
        "Al-Montaza Dental Care in Alexandria offers dental implants, full-arch rehabilitation, treatment and cosmetic dentistry, with precise solutions using the latest digital technology. The idea is clear: you understand what is happening and feel comfortable deciding.",
        "Dr. Mahmoud Attia holds a master's degree in fixed prosthodontics and dental implants from Alexandria University, supported by a specialized medical team at every step. Our Google rating is 4.9 from 454 reviews, and 100% recommend us on Facebook.",
      ],
    },
    points: [
      { ar: "علاج وتجميل الأسنان", en: "Dental treatment & cosmetic dentistry" },
      { ar: "فريق طبي متخصص في كل خطوة", en: "A specialized medical team at every step" },
      { ar: "موقع بالعربية والإنجليزية", en: "Website in Arabic and English" },
    ] satisfies L10n[],
  },
  values: {
    eyebrow: { ar: "فلسفتنا في الرعاية", en: "Our care philosophy" },
    title: { ar: "الطريقة التي نريد أن تشعر بها.", en: "The way we want you to feel." },
    items: [
      {
        icon: "ear",
        title: { ar: "نستمع أولًا", en: "We listen first" },
        text: { ar: "زيارتك تبدأ بمساحة لتحكي ما يشغلك. الفحص والخطة يأتيان بعد فهم قصتك وأسئلتك.", en: "Your visit begins with room to share what is on your mind. Examination and planning come after understanding your story and questions." },
      },
      {
        icon: "message",
        title: { ar: "نشرح بوضوح", en: "We explain clearly" },
        text: { ar: "نريد أن تفهم الخيارات والخطوات والاعتبارات بلغة مباشرة، دون ضغط لاتخاذ قرار.", en: "The aim is for you to understand options, steps and considerations in direct language, without pressure to decide." },
      },
      {
        icon: "heart",
        title: { ar: "نهتم بالراحة", en: "We care about comfort" },
        text: { ar: "من الاستقبال إلى كرسي العلاج، نلتفت للتفاصيل التي تساعدك على الشعور بالاطمئنان.", en: "From reception to the treatment chair, we pay attention to the details that help you feel at ease." },
      },
    ] satisfies { icon: string; title: L10n; text: L10n }[],
    note: {
      ar: "هذه الصياغة مبنية على انطباعات المرضى عن تجربتهم في المنتزه لطب الأسنان.",
      en: "This wording is shaped by patient feedback about the experience at Al-Montaza Dental Care.",
    },
  },
  environment: {
    eyebrow: { ar: "بيئة العيادة", en: "The clinic environment" },
    title: { ar: "مساحة مرتبة، وإيقاع هادئ.", en: "An organised space, at a calmer pace." },
    body: {
      ar: [
        "البيئة جزء من الرعاية. نهدف إلى مساحة نظيفة ومنظمة، بإضاءة مريحة وتفاصيل لا تشتت انتباهك، حتى يكون التركيز على ما تحتاجه أنت.",
        "الصور المعروضة حاليًا توضيحية وستُستبدل بصور العيادة الفعلية. لا نعرضها كأنها صور حقيقية قبل توفير التصوير الرسمي.",
      ],
      en: [
        "The environment is part of the care. The aim is a clean, organised space with comfortable lighting and details that do not distract, so the focus stays on what you need.",
        "The images currently shown are representative and will be replaced with actual clinic photography. They are not presented as real photographs until official photography is available.",
      ],
    },
    images: [
      { src: "/images/clinic-chair.webp", alt: { ar: "غرفة علاج أسنان — صورة توضيحية", en: "Dental treatment room — representative image" } },
      { src: "/images/clinic-room.webp", alt: { ar: "مساحة استقبال عيادة — صورة توضيحية", en: "Clinic reception area — representative image" } },
    ] satisfies { src: string; alt: L10n }[],
  },
  team: {
    eyebrow: { ar: "الفريق", en: "The team" },
    title: { ar: "د. محمود عطية وفريق متخصص.", en: "Dr. Mahmoud Attia and a specialized team." },
    body: {
      ar: "يقود العيادة د. محمود عطية، ماجستير التركيبات الثابتة وزراعة الأسنان من جامعة الإسكندرية، ومتخصص في زراعة الأسنان وتأهيل الفك الكامل بأحدث التكنولوجيا الرقمية، ومعه فريق طبي متخصص في كل خطوة.",
      en: "The clinic is led by Dr. Mahmoud Attia, who holds a master's degree in fixed prosthodontics and dental implants from Alexandria University. He specializes in dental implants and full-arch rehabilitation using the latest digital technology, supported by a specialized medical team at every step.",
    },
  },
  cta: {
    eyebrow: { ar: "تعرف علينا عن قرب", en: "Get to know us" },
    title: { ar: "زيارة واحدة تكفي لتبدأ.", en: "One visit is enough to begin." },
    body: {
      ar: "احجز موعدك أو أرسل استفسارك عبر واتساب، وسيساعدك فريق العيادة في الخطوة التالية.",
      en: "Book an appointment or send your question on WhatsApp, and the clinic team will help with the next step.",
    },
  },
} as const;
