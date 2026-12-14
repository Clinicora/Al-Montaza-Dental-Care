import { Link } from "@tanstack/react-router";
import { Info, Phone } from "lucide-react";
import { clinic } from "../content/clinic";
import { doctorPlaceholders, doctors } from "../content/doctors";
import { dentistsPage } from "../content/pages";
import { seo } from "../content/seo";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { CLINIC_PHONE_TEL, whatsappUrl } from "../i18n/types";
import { usePageMeta } from "../i18n/usePageMeta";
import { DirArrow } from "../components/Arrow";
import { CtaSection } from "../components/CtaSection";
import { DoctorPortrait } from "../components/DoctorPortrait";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { WhatsAppIcon } from "../components/icons";

export function DentistsPage() {
  const tr = useTr();
  usePageMeta({ title: seo.dentists.title, description: seo.dentists.description, path: "/dentists" });

  return (
    <>
      <PageHero
        eyebrow={tr(dentistsPage.eyebrow)}
        title={tr(dentistsPage.title)}
        lead={tr(dentistsPage.lead)}
        crumbs={[{ label: tr(dentistsPage.eyebrow) }]}
      />

      <section className="section section--white">
        <div className="container">
          <Reveal className="team-notice">
            <div className="info-panel">
              <Info size={19} aria-hidden="true" />
              <div>
                <h2>{tr(dentistsPage.noticeTitle)}</h2>
                <p>{tr(dentistsPage.notice)}</p>
              </div>
            </div>
          </Reveal>

          <div className="team-page__intro">
            <Reveal>
              <SectionHeading
                eyebrow={tr({ ar: "د. محمود عطية، فريق واحد", en: "Dr. Mahmoud Attia, one team" })}
                title={tr({ ar: "تعرف على من يعتني بك.", en: "Meet the people behind your care." })}
              />
            </Reveal>
            <Reveal delay={80}>
              <p>{tr({
                ar: "المنتزه لطب الأسنان يقوده د. محمود عطية، ماجستير التركيبات الثابتة وزراعة الأسنان من جامعة الإسكندرية، ومتخصص في زراعة الأسنان وتأهيل الفك الكامل بأحدث التكنولوجيا الرقمية.",
                en: "Al-Montaza Dental Care is led by Dr. Mahmoud Attia, who holds a master's degree in fixed prosthodontics and dental implants from Alexandria University, specializing in dental implants and full-arch rehabilitation using the latest digital technology.",
              })}</p>
              <p>{tr({
                ar: "مع د. محمود فريق طبي متخصص بيرافقك في كل خطوة، من التقييم والتصوير الرقمي وشرح خطة العلاج، حتى المتابعة بعد العلاج.",
                en: "Dr. Mahmoud is supported by a specialized medical team at every step — from assessment and digital imaging and explaining your treatment plan, through to follow-up after treatment.",
              })}</p>
            </Reveal>
          </div>

          <div className="doctor-profiles">
            {doctors.map((doctor, index) => (
              <Reveal key={doctor.id} delay={index * 60}>
                <article className="doctor-profile" id={doctor.id}>
                  <div className="doctor-profile__media">
                    <DoctorPortrait doctor={doctor} large />
                  </div>
                  <div className="doctor-profile__content">
                    <div className="doctor-profile__top">
                      <p className="eyebrow">
                        <span className="eyebrow__line" aria-hidden="true" />
                        {tr({ ar: `الطبيب 0${index + 1}`, en: `Doctor 0${index + 1}` })}
                      </p>
                      <span className="pending-badge">
                        <Info size={10} aria-hidden="true" />
                        {tr(doctorPlaceholders.profileBadge)}
                      </span>
                    </div>
                    <h2>{tr(doctor.name)}</h2>
                    {doctor.fullNamePending && <p className="doctor-profile__name-note">{tr(dentistsPage.fullNamePending)}</p>}

                    <dl className="profile-fields">
                      <div className="profile-field">
                        <dt>{tr(dentistsPage.profileLabels.specialty)}</dt>
                        <dd>{tr(doctor.specialty)}</dd>
                      </div>
                      <div className="profile-field">
                        <dt>{tr(dentistsPage.profileLabels.biography)}</dt>
                        <dd>{tr(doctor.bio)}</dd>
                      </div>
                      <div className="profile-field">
                        <dt>{tr(dentistsPage.profileLabels.qualifications)}</dt>
                        <dd>{tr(doctor.qualifications)}</dd>
                      </div>
                    </dl>

                    <div className="doctor-profile__actions">
                      <Link to="/book" className="btn btn--primary btn--sm">
                        {tr(ui.bookVisit)}
                        <DirArrow size={15} />
                      </Link>
                      <a
                        href={whatsappUrl(tr(clinic.whatsappMessage))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline btn--sm"
                      >
                        <WhatsAppIcon width={15} height={15} />
                        {tr(ui.whatsappShort)}
                      </a>
                      <a href={CLINIC_PHONE_TEL} className="btn btn--ghost btn--sm">
                        <Phone size={15} aria-hidden="true" />
                        <span dir="ltr">{clinic.phoneDisplay}</span>
                      </a>
                    </div>

                    <p className="doctor-profile__note">
                      <Info size={12} aria-hidden="true" />
                      {tr(dentistsPage.profileNote)}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow={tr({ ar: "فريق العيادة", en: "The clinic team" })}
        title={tr(dentistsPage.ctaTitle)}
        body={tr(dentistsPage.ctaBody)}
        image="/images/dentist-working.webp"
        imageAlt={tr(ui.representativeImage)}
      />
    </>
  );
}
