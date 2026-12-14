import { Link } from "@tanstack/react-router";
import { useLanguage } from "../i18n/useLanguage";

export function Logo({ light = false, linked = true }: { light?: boolean; linked?: boolean }) {
  const { lang } = useLanguage();
  const content = (
    <span className={`logo ${light ? "logo--light" : ""}`}>
      <img className="logo__mark" src="/images/almontaza-logo.svg" alt="" />
      <span className="logo__text">
        <span className="logo__name">{lang === "ar" ? "المنتزه" : "Al-Montaza"}</span>
        <span className="logo__sub">{lang === "ar" ? "لطب الأسنان" : "Dental Care"}</span>
      </span>
    </span>
  );

  if (!linked) return content;

  return (
    <Link to="/" className="logo-link" aria-label={lang === "ar" ? "المنتزه لطب الأسنان — الرئيسية" : "Al-Montaza Dental Care — Home"}>
      {content}
    </Link>
  );
}
