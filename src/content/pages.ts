import type { L10n } from "../i18n/types";

export const servicesPage = {
  eyebrow: { ar: "خدماتنا", en: "Our services" },
  title: { ar: "علاجات أسنان تُشرح بوضوح، من البداية.", en: "Dental treatments, explained clearly from the start." },
  lead: {
    ar: "هذه هي الخدمات المعروضة حاليًا. لكل خدمة صفحة توضح ما تتضمنه عمومًا، ولمن قد تكون مناسبة، وكيف تسير خطوات العلاج. القائمة النهائية للعلاجات قابلة للتوسع بعد اعتماد العيادة.",
    en: "These are the services currently listed. Each has a page explaining what it generally involves, who it may suit, and how treatment typically progresses. The final treatment list can grow once the clinic confirms it.",
  },
  note: {
    ar: "ليست قائمة كاملة. الخدمات الإضافية ستُضاف بعد تأكيدها من العيادة، ويمكن توسيع هذا القسم دون تغيير تصميم الموقع.",
    en: "This is not a complete list. Additional services will be added once confirmed by the clinic, and this section is designed to expand without redesigning the site.",
  },
  processEyebrow: { ar: "كيف تسير الأمور", en: "How it works" },
  processTitle: { ar: "أربع خطوات عامة قبل أي علاج.", en: "Four general steps before any treatment." },
  processLead: {
    ar: "الخطوات تختلف حسب حالتك، لكن هذه هي الصورة العامة لما يمكن توقعه من أول استشارة.",
    en: "Steps vary with your situation, but this is the general picture of what to expect from your first consultation.",
  },
  disclaimer: {
    ar: "المحتوى تعليمي عام ولا يغني عن الفحص. لا يمكن ضمان نتيجة علاج أو تحديده قبل تقييم الطبيب.",
    en: "Content is general education and does not replace an examination. A treatment or result cannot be guaranteed or prescribed before a dentist's assessment.",
  },
  ctaTitle: { ar: "لست متأكدًا من الخدمة المناسبة؟", en: "Not sure which service you need?" },
  ctaBody: {
    ar: "لا بأس. ابدأ باستشارة، وسيساعدك الطبيب على فهم الخيارات المناسبة لحالتك بدلًا من اختيار علاج من القائمة.",
    en: "That is completely fine. Start with a consultation and your dentist can help you understand the options for your situation instead of choosing from a list.",
  },
  detail: {
    overview: { ar: "نظرة عامة", en: "Overview" },
    involves: { ar: "ما يتضمنه العلاج", en: "What treatment involves" },
    candidates: { ar: "من قد يستفيد؟", en: "Who may benefit?" },
    process: { ar: "خطوات العلاج عمومًا", en: "The general treatment process" },
    faqs: { ar: "أسئلة شائعة عن الخدمة", en: "Common questions" },
    related: { ar: "خدمات أخرى", en: "Other services" },
    ctaTitle: { ar: "هل تريد مناقشة حالتك؟", en: "Would you like to discuss your situation?" },
    ctaBody: {
      ar: "جهّز طلب موعد أو تواصل مع العيادة عبر واتساب أو الهاتف. سيتم تحديد الخيار المناسب بعد الفحص.",
      en: "Prepare an appointment request or contact the clinic by WhatsApp or phone. The right option will be decided after an examination.",
    },
    backToServices: { ar: "كل الخدمات", en: "All services" },
  },
} as const;

export const dentistsPage = {
  eyebrow: { ar: "أطباؤنا", en: "Our doctors" },
  title: { ar: "الفريق الذي يعتني بابتسامتك.", en: "The team behind your care." },
  lead: {
    ar: "يقود المنتزه لطب الأسنان د. محمود عطية، ماجستير التركيبات الثابتة وزراعة الأسنان من جامعة الإسكندرية، ومتخصص في زراعة الأسنان وتأهيل الفك الكامل بأحدث التكنولوجيا الرقمية، ومعه فريق طبي متخصص في كل خطوة.",
    en: "Al-Montaza Dental Care is led by Dr. Mahmoud Attia, who holds a master's degree in fixed prosthodontics and dental implants from Alexandria University. He specializes in dental implants and full-arch rehabilitation using the latest digital technology, supported by a specialized medical team at every step.",
  },
  noticeTitle: { ar: "عن هذه الصفحة", en: "About this page" },
  notice: {
    ar: "الصورة الرسمية للطبيب لم تُوفَّر بعد، لذلك الإطار الظاهر مؤقت وقابل للاستبدال. لا نستخدم صور أشخاص آخرين ونقدّمهم كأنهم أطباء العيادة.",
    en: "The doctor's official portrait has not been provided yet, so the frame shown is a temporary placeholder that can be replaced. We do not use photographs of other people and present them as the clinic's doctors.",
  },
  profileLabels: {
    specialty: { ar: "التخصص", en: "Specialty" },
    biography: { ar: "نبذة", en: "Biography" },
    qualifications: { ar: "المؤهلات", en: "Qualifications" },
  },
  profileNote: {
    ar: "التخصص والمؤهلات والنبذة معروضة كما زوّدتنا العيادة بها. ستُستبدل الصورة المؤقتة بالصورة الرسمية فور توفرها.",
    en: "The specialty, qualifications and biography are shown as provided by the clinic. The placeholder portrait will be replaced with the official photo as soon as it is available.",
  },
  fullNamePending: { ar: "", en: "" },
  ctaTitle: { ar: "هل ترغب في حجز زيارة؟", en: "Would you like to book a visit?" },
  ctaBody: {
    ar: "يمكنك تجهيز طلب موعد أو التواصل مع العيادة مباشرة. سيساعدك الفريق في اختيار الوقت المناسب.",
    en: "Prepare an appointment request or contact the clinic directly. The team will help you find a suitable time.",
  },
} as const;

export const contactPage = {
  eyebrow: { ar: "تواصل معنا", en: "Contact" },
  title: { ar: "نسعد بسماعك.", en: "We would love to hear from you." },
  lead: {
    ar: "اتصل بالعيادة على ٠١٠٩٨٩١٣١٤١ أو ابعتلها على واتساب، أو افتح موقعنا على الخريطة. تقدر كمان تجهز طلب موعد من الموقع وتبعته على واتساب.",
    en: "Call the clinic on 010 98913141, message on WhatsApp, or open our location on the map. You can also prepare an appointment request on this site and send it through WhatsApp.",
  },
  cards: {
    callTitle: { ar: "اتصل بالعيادة", en: "Call the clinic" },
    callBody: { ar: "للاستفسار عن الخدمات أو المواعيد.", en: "For questions about services or appointments." },
    whatsappTitle: { ar: "واتساب", en: "WhatsApp" },
    whatsappBody: { ar: "أرسل رسالة سريعة، وسيتم الرد عليك عند توفر الفريق.", en: "Send a quick message and the team will reply when available." },
    visitTitle: { ar: "زيارة العيادة", en: "Visit the clinic" },
    visitBody: { ar: "افتح الخريطة للوصول إلى موقع العيادة في الإسكندرية.", en: "Open the map for directions to the clinic in Alexandria." },
  },
  formTitle: { ar: "اطلب موعدًا", en: "Request an appointment" },
  formLead: {
    ar: "املأ البيانات وسنجهّز لك رسالة واتساب بالتفاصيل. لا يتم إرسال أي طلب من الموقع نفسه.",
    en: "Fill in your details and we will prepare a WhatsApp message for you. Nothing is submitted by the website itself.",
  },
  mapTitle: { ar: "موقع العيادة", en: "Clinic location" },
  mapLead: {
    ar: "موقع العيادة مثبت على الخريطة بالإحداثيات 31.2788247، 30.0132663 في الإسكندرية. افتح «الاتجاهات» للوصول إلينا، أو اتصل بنا على ٠١٠٩٨٩١٣١٤١ قبل الزيارة.",
    en: "The clinic is pinned on the map at 31.2788247, 30.0132663 in Alexandria. Open the directions link to reach us, or call 010 98913141 before visiting.",
  },
  socialTitle: { ar: "تابع العيادة", en: "Follow the clinic" },
  socialLead: {
    ar: "لمتابعة أخبار العيادة وتقييمات المرضى، يمكنك زيارة صفحتنا على فيسبوك أو قراءة مراجعاتنا على جوجل.",
    en: "For clinic updates and patient feedback, visit our Facebook page or read our Google reviews.",
  },
  hoursTitle: { ar: "مواعيد العمل", en: "Working hours" },
  formAsideTitle: { ar: "تفضل التواصل المباشر؟", en: "Prefer to talk directly?" },
  formAsideBody: {
    ar: "الاتصال أو واتساب أسرع طريقة للتأكد من المواعيد والخدمات. الموقع لا يؤكد الحجوزات.",
    en: "Calling or WhatsApp is the quickest way to confirm appointments and services. The website does not confirm bookings.",
  },
} as const;

export const bookPage = {
  eyebrow: { ar: "حجز موعد", en: "Book an appointment" },
  title: { ar: "لنبدأ بخطوة بسيطة.", en: "Let's start with one simple step." },
  lead: {
    ar: "أخبرنا بمناسبة الموعد والخدمة التي تهمك. سنجهّز رسالة واتساب كاملة لترسلها للعيادة، ثم يؤكد الفريق الموعد معك.",
    en: "Tell us when you would like to visit and which service interests you. We'll prepare a complete WhatsApp message for you to send, then the team will confirm the appointment with you.",
  },
  noteTitle: { ar: "كيف يعمل هذا النموذج؟", en: "How this form works" },
  note: {
    ar: "هذا النموذج لا يحجز موعدًا مباشرة. بعد الضغط على الإرسال، يفتح واتساب برسالة تحتوي على بياناتك، ويجب أن ترسلها بنفسك إلى العيادة. لا يصبح الموعد مؤكدًا إلا بعد رد العيادة.",
    en: "This form does not book an appointment directly. After you press send, WhatsApp opens with a message containing your details, which you must send to the clinic yourself. The appointment is only confirmed after the clinic replies.",
  },
  steps: [
    { ar: "أدخل بياناتك الأساسية واختر الخدمة والتاريخ.", en: "Enter your basic details and choose a service and date." },
    { ar: "راجع رسالة واتساب التي تم تجهيزها، وعدّلها إن أردت.", en: "Review the WhatsApp message we prepare and edit it if you wish." },
    { ar: "أرسل الرسالة، وانتظر تأكيد العيادة للموعد.", en: "Send it and wait for the clinic to confirm your appointment." },
  ] satisfies L10n[],
  directTitle: { ar: "تفضل الحجز بالاتصال؟", en: "Prefer to book by phone?" },
  directBody: {
    ar: "اتصل بالعيادة مباشرة وسيسعد الفريق بمساعدتك في اختيار الموعد.",
    en: "Call the clinic directly and the team will be glad to help you find an appointment.",
  },
  image: "/images/smile.webp",
  imageAlt: { ar: "ابتسامة طبيعية — صورة توضيحية", en: "A natural smile — representative image" },
} as const;

export const notFoundPage = {
  eyebrow: { ar: "خطأ 404", en: "Error 404" },
  title: { ar: "الصفحة التي تبحث عنها غير موجودة.", en: "The page you're looking for doesn't exist." },
  body: {
    ar: "قد يكون الرابط قديمًا أو تم تغييره. يمكنك العودة للرئيسية أو التواصل مع العيادة مباشرة.",
    en: "The link may be old or may have changed. You can return to the homepage or contact the clinic directly.",
  },
} as const;
