export type Locale = "ar" | "en";

/** A localized value, keyed by locale. */
export type L10n<T = string> = Record<Locale, T>;

export const CLINIC_PHONE_DISPLAY = "010 98913141";
export const CLINIC_PHONE_E164 = "+201098913141";
export const CLINIC_PHONE_TEL = "tel:+201098913141";
export const CLINIC_WHATSAPP_NUMBER = "201098913141";

/** The clinic's supplied booking link. */
export const CLINIC_WHATSAPP_BASE_URL = "https://wsend.co/201098913141";

export function whatsappUrl(message: string) {
  return `${CLINIC_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
