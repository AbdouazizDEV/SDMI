import { getTranslations } from "next-intl/server";
import {
  ClockIcon,
  FileTextIcon,
  MailIcon,
  MapPinIcon,
  NavigationIcon,
  PhoneIcon,
  TruckIcon,
  WrenchIcon,
} from "lucide-react";

import { ContactGoogleMap } from "@/components/features/contact/contact-google-map";
import { CompanyFinalCta } from "@/components/features/company/company-final-cta";
import { PageMain } from "@/components/layout/page-main";
import { CompanyPageHero } from "@/components/patterns/company-page-hero";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { contactMapDirectionsUrl } from "@/lib/site/contact-map";
import { siteConfig } from "@/lib/site";

const serviceIcons = [TruckIcon, WrenchIcon, FileTextIcon] as const;

const heroCtaClass =
  "bg-cta text-cta-foreground hover:bg-cta/90 inline-flex h-12 items-center justify-center gap-2 rounded-sm px-6 text-sm font-bold tracking-wide uppercase shadow-lg transition-colors";
const heroWhatsappClass =
  "bg-whatsapp text-whatsapp-foreground hover:opacity-90 inline-flex h-12 items-center justify-center gap-2 rounded-sm px-6 text-sm font-bold tracking-wide uppercase transition-opacity";
const heroOutlineClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-sm border-2 border-white/70 bg-black/20 px-6 text-sm font-bold tracking-wide text-white uppercase backdrop-blur-sm transition-colors hover:bg-white/10";
const panelCtaClass =
  "bg-cta text-cta-foreground hover:bg-cta/90 inline-flex h-12 items-center justify-center rounded-sm px-6 text-sm font-semibold transition-colors";
const panelWhatsappClass =
  "bg-whatsapp text-whatsapp-foreground hover:opacity-90 inline-flex h-12 items-center justify-center rounded-sm px-6 text-sm font-semibold transition-opacity";

export async function ContactAgencyPage() {
  const t = await getTranslations("Contact");
  const { address, phones, email, hours } = siteConfig.contact;
  const [mainPhone] = phones;
  const services = t.raw("services") as { title: string; body: string }[];

  return (
    <PageMain>
      <CompanyPageHero
        breadcrumbHome={t("breadcrumbHome")}
        breadcrumbCurrent={t("breadcrumbCurrent")}
        breadcrumbLabel={t("breadcrumbLabel")}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        imageSrc="/images/Protection_incendie.jpeg"
        imageAlt={t("heroImageAlt")}
        actions={
          <>
            <a href={mainPhone.href} className={heroCtaClass}>
              <PhoneIcon aria-hidden className="size-4" />
              {t("heroCallCta")}
            </a>
            <a
              href={siteConfig.contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className={heroWhatsappClass}
            >
              {t("whatsappCta")}
            </a>
            <Link href="/devis" className={heroOutlineClass}>
              {t("quoteCta")}
            </Link>
          </>
        }
      />

      <div className="relative z-10 mx-auto -mt-12 w-full max-w-7xl px-4 lg:-mt-16 lg:px-6">
        <ul className="grid gap-4 md:grid-cols-3">
          <li>
            <article className="sdmi-surface-card sdmi-surface-card-accent h-full bg-card p-6">
              <div className="bg-cta/10 text-cta mb-4 flex size-12 items-center justify-center rounded-xl ring-1 ring-cta/20">
                <MapPinIcon aria-hidden className="size-6" />
              </div>
              <h2 className="font-heading text-primary text-sm font-bold tracking-tight uppercase">
                {t("depotTitle")}
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.city}
              </p>
              <a
                href={contactMapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-semibold hover:text-cta"
              >
                <NavigationIcon aria-hidden className="size-4" />
                {t("directionsCta")}
              </a>
            </article>
          </li>
          <li>
            <article className="sdmi-surface-card sdmi-surface-card-accent h-full bg-card p-6">
              <div className="bg-cta/10 text-cta mb-4 flex size-12 items-center justify-center rounded-xl ring-1 ring-cta/20">
                <PhoneIcon aria-hidden className="size-6" />
              </div>
              <h2 className="font-heading text-primary text-sm font-bold tracking-tight uppercase">
                {t("phoneTitle")}
              </h2>
              <a
                href={mainPhone.href}
                className="text-foreground mt-3 block text-xl font-semibold hover:text-cta"
              >
                {mainPhone.display}
              </a>
              <p className="text-muted-foreground mt-4 flex items-center gap-2 text-sm">
                <MailIcon aria-hidden className="size-4 shrink-0 text-cta" />
                <a href={`mailto:${email}`} className="font-medium hover:text-cta">
                  {email}
                </a>
              </p>
            </article>
          </li>
          <li>
            <article className="sdmi-surface-card sdmi-surface-card-accent h-full bg-card p-6">
              <div className="bg-cta/10 text-cta mb-4 flex size-12 items-center justify-center rounded-xl ring-1 ring-cta/20">
                <ClockIcon aria-hidden className="size-6" />
              </div>
              <h2 className="font-heading text-primary text-sm font-bold tracking-tight uppercase">
                {t("hoursTitle")}
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                {hours.weekdays}
                <br />
                {hours.saturday}
              </p>
            </article>
          </li>
        </ul>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-14 px-4 py-14 lg:space-y-16 lg:px-6 lg:py-16">
        <section aria-labelledby="contact-services-heading">
          <p className="text-cta mb-2 text-xs font-bold tracking-widest uppercase">
            {t("eyebrow")}
          </p>
          <h2
            id="contact-services-heading"
            className="font-heading text-primary sdmi-heading-accent mb-8 text-2xl font-bold tracking-tight uppercase md:text-3xl"
          >
            {t("servicesTitle")}
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item, index) => {
              const Icon = serviceIcons[index] ?? FileTextIcon;
              return (
                <li key={item.title}>
                  <article className="sdmi-surface-card sdmi-surface-card-accent group h-full bg-card p-6 md:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <div className="bg-cta/10 text-cta flex size-12 items-center justify-center rounded-xl ring-1 ring-cta/20 transition-colors group-hover:bg-cta group-hover:text-cta-foreground">
                        <Icon aria-hidden className="size-6" />
                      </div>
                      <span className="font-heading text-primary/20 text-3xl font-bold">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-primary mt-5 text-lg font-bold tracking-tight uppercase">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      {item.body}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="contact-map-heading"
          className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-stretch"
        >
          <div className="min-w-0">
            <h2
              id="contact-map-heading"
              className="font-heading text-primary sdmi-heading-accent mb-2 text-2xl font-bold tracking-tight uppercase"
            >
              {t("mapTitle")}
            </h2>
            <p className="text-muted-foreground mb-5 max-w-xl text-sm leading-relaxed md:text-base">
              {t("mapDescription")}
            </p>
            <ContactGoogleMap
              title={t("mapIframeTitle")}
              className="min-h-[320px] rounded-2xl md:min-h-[420px]"
            />
            <a
              href={contactMapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "outline",
                className: "mt-4 h-11 rounded-sm font-semibold",
              })}
            >
              <NavigationIcon aria-hidden className="size-4" />
              {t("directionsCta")}
            </a>
          </div>

          <aside
            className="relative overflow-hidden rounded-2xl bg-[linear-gradient(165deg,#0f2438_0%,#1b3a57_52%,#152a3f_100%)] p-6 text-white shadow-[0_24px_60px_-28px_rgba(15,36,56,0.7)] md:p-8"
            aria-labelledby="contact-commercial-heading"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-[radial-gradient(circle,rgba(232,114,12,0.35),transparent_70%)] blur-2xl"
            />
            <div className="relative">
              <FileTextIcon aria-hidden className="text-cta size-8" />
              <h2
                id="contact-commercial-heading"
                className="font-heading mt-4 text-2xl font-bold tracking-tight uppercase"
              >
                {t("formTitle")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {t("formHint")}
              </p>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {(t.raw("formBullets") as string[]).map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span
                      className="bg-cta mt-2 size-1.5 shrink-0 rounded-full"
                      aria-hidden
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-white/65">{t("commercialNote")}</p>
              <div className="mt-7 flex flex-col gap-3">
                <Link href="/devis" className={panelCtaClass}>
                  {t("quoteCta")}
                </Link>
                <a
                  href={siteConfig.contact.whatsapp.href}
                  className={panelWhatsappClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("whatsappCta")}
                </a>
              </div>
            </div>
          </aside>
        </section>
      </div>

      <CompanyFinalCta />
    </PageMain>
  );
}
