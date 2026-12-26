"use client";

import {
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  PackageSearchIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, useRouter } from "@/i18n/navigation";
import {
  buildStockSelectorQueryString,
  getStockSelectorFamilyOptions,
  stockSelectorDnKeys,
  stockSelectorMaterialKeys,
  stockSelectorPressureOptionKeys,
} from "@/lib/catalog/stock-selector-params";
import type { SiteLocale } from "@/lib/site";
import { cn } from "@/lib/utils";

type HomeStockSelectorPanelProps = {
  variant?: "card" | "heroFooter";
};

type StockOption = { value: string; label: string };

type StockSelectorState = {
  family: string;
  dn: string;
  pressure: string;
  material: string;
  setFamily: (value: string) => void;
  setDn: (value: string) => void;
  setPressure: (value: string) => void;
  setMaterial: (value: string) => void;
  familyOptions: StockOption[];
  dnOptions: StockOption[];
  pressureOptions: StockOption[];
  materialOptions: StockOption[];
  activeCount: number;
  reset: () => void;
  filterStock: () => void;
};

function useStockSelectorState(): StockSelectorState {
  const t = useTranslations("Home.stockSelector");
  const locale = useLocale() as SiteLocale;
  const router = useRouter();
  const [family, setFamily] = useState("all");
  const [dn, setDn] = useState("all");
  const [pressure, setPressure] = useState("all");
  const [material, setMaterial] = useState("all");

  const familyOptions = useMemo(() => {
    const options = getStockSelectorFamilyOptions(locale);
    return [
      { value: "all", label: t("familyOptions.all") },
      ...options.map((option) => ({
        value: option.slug,
        label: option.label,
      })),
    ];
  }, [locale, t]);

  const dnOptions = useMemo(
    () =>
      stockSelectorDnKeys.map((value) => ({
        value,
        label: t(`dnOptions.${value}`),
      })),
    [t],
  );
  const pressureOptions = useMemo(
    () =>
      stockSelectorPressureOptionKeys.map((value) => ({
        value,
        label: t(`pressureOptions.${value}`),
      })),
    [t],
  );
  const materialOptions = useMemo(
    () =>
      stockSelectorMaterialKeys.map((value) => ({
        value,
        label: t(`materialOptions.${value}`),
      })),
    [t],
  );

  const activeCount = [family, dn, pressure, material].filter(
    (value) => value !== "all",
  ).length;

  function reset() {
    setFamily("all");
    setDn("all");
    setPressure("all");
    setMaterial("all");
  }

  function filterStock() {
    const query = buildStockSelectorQueryString({
      family,
      dn,
      pressure,
      material,
    });
    router.push(`/produits${query}#catalog-live-results`);
  }

  return {
    family,
    dn,
    pressure,
    material,
    setFamily,
    setDn,
    setPressure,
    setMaterial,
    familyOptions,
    dnOptions,
    pressureOptions,
    materialOptions,
    activeCount,
    reset,
    filterStock,
  };
}

export function HomeStockSelectorPanel({
  variant = "card",
}: HomeStockSelectorPanelProps) {
  const t = useTranslations("Home.stockSelector");
  const state = useStockSelectorState();
  const isHero = variant === "heroFooter";

  const fields = (
    <>
      <StockSelect
        id="stock-family"
        label={t("familyLabel")}
        value={state.family}
        onChange={state.setFamily}
        hero={isHero}
        options={state.familyOptions}
      />
      <StockSelect
        id="stock-dn"
        label={t("dnLabel")}
        value={state.dn}
        onChange={state.setDn}
        hero={isHero}
        options={state.dnOptions}
      />
      <StockSelect
        id="stock-pressure"
        label={t("pressureLabel")}
        value={state.pressure}
        onChange={state.setPressure}
        hero={isHero}
        options={state.pressureOptions}
      />
      <StockSelect
        id="stock-material"
        label={t("materialLabel")}
        value={state.material}
        onChange={state.setMaterial}
        hero={isHero}
        options={state.materialOptions}
      />
    </>
  );

  if (isHero) {
    return (
      <>
        <div className="lg:hidden">
          <HomeStockSelectorMobile state={state} />
        </div>
        <div className="hidden space-y-4 lg:block">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))_auto] xl:items-end xl:gap-4">
            {fields}
            <button
              type="button"
              onClick={state.filterStock}
              className={cn(
                buttonVariants({
                  className:
                    "bg-cta text-cta-foreground hover:bg-cta/90 group h-11 w-full rounded-sm px-5 text-xs font-bold tracking-wide uppercase shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)] xl:min-w-[13.5rem]",
                }),
              )}
            >
              <span className="inline-flex items-center gap-2">
                <PackageSearchIcon aria-hidden className="size-4 shrink-0" />
                {t("filterCtaDakar")}
                <ArrowRightIcon
                  aria-hidden
                  className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </button>
          </div>
          <p className="text-primary-foreground/65 text-[11px] leading-relaxed tracking-wide sm:text-xs">
            {state.activeCount > 0 ? t("activeHint") : t("idleHint")}
          </p>
        </div>
      </>
    );
  }

  return (
    <div className="border-border/80 from-card via-card to-muted/30 rounded-sm border bg-gradient-to-br p-5 shadow-lg lg:p-6">
      <p className="font-heading text-primary mb-1 text-lg font-bold tracking-wide uppercase">
        {t("title")}
      </p>
      <p className="text-muted-foreground mb-5 text-sm">{t("idleHint")}</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{fields}</div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          className={buttonVariants({
            className:
              "bg-cta text-cta-foreground hover:bg-cta/90 group h-11 rounded-sm px-6 font-semibold tracking-wide uppercase",
          })}
          onClick={state.filterStock}
        >
          <span className="inline-flex items-center gap-2">
            {t("filterCta")}
            <ArrowRightIcon
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </button>
        <Link
          href="/documentation"
          className={buttonVariants({
            variant: "outline",
            className: "h-11 rounded-sm px-6 font-semibold",
          })}
        >
          {t("catalogPdfCta")}
        </Link>
      </div>
    </div>
  );
}

function HomeStockSelectorMobile({ state }: { state: StockSelectorState }) {
  const t = useTranslations("Home.stockSelector");
  const [open, setOpen] = useState(false);

  const selectedLabels = [
    state.family !== "all"
      ? state.familyOptions.find((option) => option.value === state.family)?.label
      : null,
    state.dn !== "all"
      ? state.dnOptions.find((option) => option.value === state.dn)?.label
      : null,
    state.pressure !== "all"
      ? state.pressureOptions.find((option) => option.value === state.pressure)
          ?.label
      : null,
    state.material !== "all"
      ? state.materialOptions.find((option) => option.value === state.material)
          ?.label
      : null,
  ].filter((label): label is string => Boolean(label));

  const summary =
    selectedLabels.length > 0 ? selectedLabels.join(" · ") : t("mobileSubtitle");

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(
          "flex w-full items-center gap-3 rounded-xl border border-white/15 bg-white/10 py-3 pr-14 pl-3.5 text-left",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm",
          "focus-visible:ring-cta/60 outline-none focus-visible:ring-2",
          state.activeCount > 0 && "border-cta/50 bg-white/15",
        )}
        aria-label={t("mobileOpenCta")}
      >
        <span className="bg-cta text-cta-foreground inline-flex size-10 shrink-0 items-center justify-center rounded-lg">
          <SlidersHorizontalIcon aria-hidden className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="font-heading block text-sm font-bold tracking-wide text-white uppercase">
            {t("mobileTitle")}
          </span>
          <span className="mt-0.5 block truncate text-xs text-white/70">
            {summary}
          </span>
        </span>
        {state.activeCount > 0 ? (
          <span className="bg-cta text-cta-foreground inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold">
            {state.activeCount}
          </span>
        ) : null}
        <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-white/70" />
      </SheetTrigger>

      <SheetContent
        side="bottom"
        showCloseButton
        closeLabel={t("closeSheet")}
        overlayClassName="z-[60] bg-black/50 supports-backdrop-filter:backdrop-blur-sm"
        className={cn(
          "z-[60] h-auto max-h-[min(92vh,36rem)] gap-0 overflow-hidden rounded-t-2xl border-0 p-0",
          "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        )}
      >
        <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-border" aria-hidden />
        <SheetHeader className="border-border/70 gap-1 border-b px-4 pt-3 pb-3">
          <SheetTitle className="font-heading text-primary text-lg font-bold tracking-wide uppercase">
            {t("sheetTitle")}
          </SheetTitle>
          <SheetDescription>{t("sheetDescription")}</SheetDescription>
        </SheetHeader>

        <div className="space-y-3 px-4 py-4">
          <StockSelect
            id="stock-family-mobile"
            label={t("familyShortLabel")}
            value={state.family}
            onChange={state.setFamily}
            options={state.familyOptions}
          />
          <StockSelect
            id="stock-dn-mobile"
            label={t("dnShortLabel")}
            value={state.dn}
            onChange={state.setDn}
            options={state.dnOptions}
          />
          <StockSelect
            id="stock-pressure-mobile"
            label={t("pressureShortLabel")}
            value={state.pressure}
            onChange={state.setPressure}
            options={state.pressureOptions}
          />
          <StockSelect
            id="stock-material-mobile"
            label={t("materialShortLabel")}
            value={state.material}
            onChange={state.setMaterial}
            options={state.materialOptions}
          />
        </div>

        <div className="border-border/70 flex gap-2 border-t bg-card px-4 py-3">
          <button
            type="button"
            onClick={state.reset}
            disabled={state.activeCount === 0}
            className="border-border text-foreground hover:bg-muted inline-flex h-12 flex-1 items-center justify-center rounded-sm border px-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t("resetCta")}
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              state.filterStock();
            }}
            className="bg-cta text-cta-foreground hover:bg-cta/90 inline-flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-sm px-3 text-sm font-bold tracking-wide uppercase"
          >
            {t("applyCta")}
            <ArrowRightIcon aria-hidden className="size-4" />
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/** @deprecated Utiliser le panneau intégré au hero - conservé si réutilisation isolée. */
export function HomeStockSelectorSection() {
  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-6">
      <div className="-mt-10 lg:-mt-12">
        <HomeStockSelectorPanel variant="card" />
      </div>
    </div>
  );
}

type StockSelectProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  hero?: boolean;
};

function StockSelect({
  id,
  label,
  value,
  onChange,
  options,
  hero,
}: StockSelectProps) {
  const isActive = value !== "all";

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className={cn(
          "mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase sm:text-[11px]",
          hero ? "text-primary-foreground/70" : "text-muted-foreground",
        )}
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "h-11 w-full appearance-none rounded-sm border px-3 pr-9 text-sm outline-none transition-[border-color,box-shadow,background-color]",
            "focus-visible:ring-cta/50 focus-visible:ring-2",
            hero
              ? cn(
                  "border-white/15 bg-white/95 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-sm",
                  "hover:border-white/30 hover:bg-white",
                  isActive && "border-cta/70 ring-cta/30 ring-1",
                )
              : cn(
                  "border-input bg-background",
                  isActive && "border-cta/50 ring-cta/20 ring-1",
                ),
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2",
            hero ? "text-primary/55" : "text-muted-foreground",
          )}
        />
      </div>
    </div>
  );
}
