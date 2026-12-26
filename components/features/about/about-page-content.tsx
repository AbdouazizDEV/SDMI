import { getLocale, getTranslations } from "next-intl/server";
import {
  ArrowUpRightIcon,
  Building2Icon,
  CheckIcon,
  ClipboardListIcon,
  HeadsetIcon,
  PackageIcon,
  TimerIcon,
  WarehouseIcon,
} from "lucide-react";

import { ReferencesMarqueeBand } from "@/components/features/company/references-marquee-band";
import { ClientsMarqueeBand } from "@/components/features/company/clients-marquee-band";
import { CompanyFinalCta } from "@/components/features/company/company-final-cta";
import { QualityPillarsSection } from "@/components/features/company/quality-pillars-section";
import { SectionHeading } from "@/components/features/home/section-heading";
import { PageMain } from "@/components/layout/page-main";
import { CompanyPageHero } from "@/components/patterns/company-page-hero";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import {
  legacyAboutImagePath,
  legacyAboutIntro,
} from "@/lib/content/legacy-about";
import { pickLocalized } from "@/lib/home/pick-localized";
import type { SiteLocale } from "@/lib/site";

const figureIcons = {
  years: TimerIcon,
  families: PackageIcon,
  stock: Building2Icon,
} as const;

const figureKeys = ["years", "families", "stock"] as const;

const expertiseIcons = [WarehouseIcon, HeadsetIcon, ClipboardListIcon] as const;

const heroCtaClass =
  "bg-cta text-cta-foreground hover:bg-cta/90 inline-flex h-12 items-center justify-center rounded-sm px-6 text-sm font-bold tracking-wide uppercase shadow-lg transition-colors";
const heroOutlineClass =
  "inline-flex h-12 items-center justify-center rounded-sm border-2 border-white/70 bg-black/20 px-6 text-sm font-bold tracking-wide text-white uppercase backdrop-blur-sm transition-colors hover:bg-white/10";

export async function AboutPageContent() {
  const t = await getTranslations("About");
  const locale = (await getLocale()) as SiteLocale;
  const expertise = t.raw("expertise") as { title: string; body: string }[];
  const scopeItems = t.raw("scopeItems") as string[];
  const commitments = t.raw("commitments") as string[];
  const stats = t.raw("stats") as { label: string; value: string }[];

  return (
    <PageMain>
      <CompanyPageHero
        breadcrumbHome={t("breadcrumbHome")}
        breadcrumbCurrent={t("breadcrumbCurrent")}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        imageSrc={legacyAboutImagePath}
        imageAlt={t("heroImageAlt")}
        actions={
          <>
            <Link href="/contact" className={heroCtaClass}>
              {t("heroContactCta")}
            </Link>
            <Link href="/produits" className={heroOutlineClass}>
              {t("heroCatalogCta")}
            </Link>
          </>
        }
      />

      <div className="relative z-10 mx-auto -mt-12 w-full max-w-7xl px-4 lg:-mt-16 lg:px-6">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <li key={stat.label}>
              <div className="sdmi-surface-card sdmi-surface-card-accent h-full bg-card p-5 text-center md:p-6">
                <p className="font-heading text-cta text-2xl font-bold md:text-3xl">
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase">
                  {stat.label}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-14 px-4 py-14 lg:space-y-16 lg:px-6 lg:py-16">
        <ul className="grid gap-4 sm:grid-cols-3">
          {figureKeys.map((key) => {
            const Icon = figureIcons[key];
            return (
              <li key={key}>
                <div className="sdmi-trust-tile h-full items-center gap-4 p-5 md:p-6">
                  <div className="bg-cta/10 text-cta flex size-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-cta/20">
                    <Icon aria-hidden className="size-6" />
                  </div>
                  <div>
                    <p className="font-heading text-primary text-2xl font-bold tracking-tight">
                      {t(`figures.${key}.value`)}
                    </p>
                    <p className="text-muted-foreground mt-0.5 text-sm font-medium">
                      {t(`figures.${key}.label`)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div>
            <h2 className="font-heading text-primary sdmi-heading-accent text-2xl font-bold tracking-tight uppercase md:text-3xl">
              {t("missionTitle")}
            </h2>
            <p className="text-muted-foreground mt-5 text-base leading-relaxed md:text-[1.05rem]">
              {pickLocalized(legacyAboutIntro, locale)}
            </p>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              {t("body")}
            </p>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              {t("bodySecondary")}
            </p>
          </div>
          <div className="sdmi-surface-card sdmi-surface-card-accent bg-card p-6 md:p-8">
            <h2 className="font-heading text-primary text-xl font-bold tracking-tight uppercase">
              {t("suppliersTitle")}
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {t("suppliersDescription")}
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[0, 1, 2].map((index) => (
                <li key={index} className="flex gap-3">
                  <CheckIcon
                    aria-hidden
                    className="text-cta mt-0.5 size-4 shrink-0"
                  />
                  <span>{t(`suppliersItems.${index}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section aria-labelledby="about-expertise-heading">
          <SectionHeading
            id="about-expertise-heading"
            title={t("expertiseTitle")}
            description={t("expertiseDescription") || undefined}
            className="mb-8"
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item, index) => {
              const Icon = expertiseIcons[index] ?? PackageIcon;
              return (
                <li key={item.title}>
                  <article className="sdmi-surface-card sdmi-surface-card-accent group h-full bg-card p-6 md:p-7">
                    <div className="bg-cta/10 text-cta mb-4 flex size-12 items-center justify-center rounded-xl ring-1 ring-cta/20 transition-colors group-hover:bg-cta group-hover:text-cta-foreground">
                      <Icon aria-hidden className="size-6" />
                    </div>
                    <h3 className="font-heading text-primary text-lg font-bold tracking-tight uppercase">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                      {item.body}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="about-scope-heading"
            className="rounded-2xl border border-border/70 bg-card p-6 md:p-8"
          >
            <h2
              id="about-scope-heading"
              className="font-heading text-primary sdmi-heading-accent text-xl font-bold tracking-tight uppercase md:text-2xl"
            >
              {t("scopeTitle")}
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-relaxed md:text-base">
              {t("scopeDescription")}
            </p>
            <ul className="mt-6 space-y-3">
              {scopeItems.map((item) => (
                <li
                  key={item}
                  className="text-muted-foreground flex gap-3 text-sm leading-relaxed md:text-base"
                >
                  <CheckIcon
                    aria-hidden
                    className="text-cta mt-0.5 size-4 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/secteurs"
              className="text-primary hover:text-cta mt-7 inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide uppercase"
            >
              {t("scopeCta")}
              <ArrowUpRightIcon aria-hidden className="size-4" />
            </Link>
          </section>

          <section
            className="relative overflow-hidden rounded-2xl bg-[linear-gradient(165deg,#0f2438_0%,#1b3a57_55%,#152a3f_100%)] p-6 text-white md:p-8"
            aria-labelledby="about-commitments-heading"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-12 size-48 rounded-full bg-[radial-gradient(circle,rgba(232,114,12,0.32),transparent_70%)] blur-2xl"
            />
            <h2
              id="about-commitments-heading"
              className="font-heading relative text-xl font-bold tracking-tight uppercase md:text-2xl"
            >
              {t("commitmentsTitle")}
            </h2>
            <ul className="relative mt-6 space-y-4">
              {commitments.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-white/85 md:text-base"
                >
                  <CheckIcon
                    aria-hidden
                    className="text-cta mt-0.5 size-4 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section
          className="sdmi-surface-card sdmi-surface-card-accent flex flex-col gap-5 bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8"
          aria-labelledby="about-cta-heading"
        >
          <div>
            <h2
              id="about-cta-heading"
              className="font-heading text-primary text-xl font-bold tracking-tight uppercase md:text-2xl"
            >
              {t("ctaTitle")}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl text-sm md:text-base">
              {t("ctaDescription")}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row md:shrink-0">
            <Link
              href="/contact"
              className={buttonVariants({
                className:
                  "bg-primary text-primary-foreground hover:bg-primary/90 h-12 rounded-sm px-6 font-semibold",
              })}
            >
              {t("ctaContact")}
            </Link>
            <Link
              href="/produits"
              className={buttonVariants({
                variant: "outline",
                className: "h-12 rounded-sm px-6 font-semibold",
              })}
            >
              {t("ctaCatalog")}
            </Link>
          </div>
        </section>
      </div>

      <ReferencesMarqueeBand />
      <ClientsMarqueeBand titleNamespace="About" titleKey="partnersTitle" />
      <QualityPillarsSection />
      <CompanyFinalCta />
    </PageMain>
  );
}
