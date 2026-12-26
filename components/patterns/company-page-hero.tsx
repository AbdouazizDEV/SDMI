import type { ReactNode } from "react";
import Image from "next/image";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type CompanyPageHeroProps = {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  breadcrumbLabel?: string;
  eyebrow: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  actions?: ReactNode;
  className?: string;
};

export function CompanyPageHero({
  breadcrumbHome,
  breadcrumbCurrent,
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  actions,
  className,
}: CompanyPageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate min-h-[28rem] overflow-hidden bg-primary text-primary-foreground lg:min-h-[32rem]",
        className,
      )}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt ?? ""}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      ) : null}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0",
          imageSrc
            ? "bg-[linear-gradient(105deg,rgba(15,36,56,0.92)_0%,rgba(27,58,87,0.78)_42%,rgba(15,36,56,0.55)_100%)]"
            : "bg-[linear-gradient(120deg,#0f2438_0%,#1b3a57_52%,#152a3f_100%)]",
        )}
      />
      {imageSrc ? (
        <div aria-hidden className="sdmi-hero-overlay absolute inset-0 opacity-70" />
      ) : null}
      {!imageSrc ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-16 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(232,114,12,0.32),transparent_68%)] blur-2xl"
          />
          <div
            aria-hidden
            className="sdmi-company-hero-grid pointer-events-none absolute inset-0 opacity-[0.16]"
          />
        </>
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-16 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(232,114,12,0.28),transparent_68%)] blur-2xl"
        />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[28rem] max-w-7xl flex-col justify-center px-4 pt-8 pb-24 lg:min-h-[32rem] lg:px-6 lg:pt-10 lg:pb-28">
        <nav aria-label={breadcrumbLabel ?? breadcrumbCurrent} className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-white/60 uppercase">
            <li>
              <Link href="/" className="hover:text-cta transition-colors">
                {breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-white/90">{breadcrumbCurrent}</li>
          </ol>
        </nav>

        <p className="sdmi-company-hero-enter border-cta/50 mb-4 inline-flex w-fit items-center gap-2 rounded-sm border bg-black/25 px-3 py-1.5 text-[11px] font-bold tracking-[0.2em] text-cta uppercase backdrop-blur-sm">
          {eyebrow}
        </p>
        <h1 className="sdmi-company-hero-enter sdmi-company-hero-enter-delay-1 font-heading max-w-4xl text-4xl leading-[1.02] font-bold tracking-tight uppercase drop-shadow-[0_2px_24px_rgba(0,0,0,0.35)] md:text-5xl lg:text-[3.35rem]">
          {title}
        </h1>
        {description ? (
          <p className="sdmi-company-hero-enter sdmi-company-hero-enter-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            {description}
          </p>
        ) : null}
        {actions ? (
          <div className="sdmi-company-hero-enter sdmi-company-hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {actions}
          </div>
        ) : null}
      </div>
    </section>
  );
}
