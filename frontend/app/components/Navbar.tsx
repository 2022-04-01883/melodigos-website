"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useSetLocale, type Locale } from "./I18nProvider";

const links = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/faq", key: "faq" },
  { href: "/about", key: "about" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const locale = useLocale() as Locale;
  const setLocale = useSetLocale();
  const t = useTranslations("nav");
  const nextLocale: Locale = locale === "en" ? "sw" : "en";
  const switchLabel = locale === "en" ? t("changeToSwahili") : t("changeToEnglish");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo-icon.png"
            alt=""
            width={65}
            height={40}
            priority
            className="h-10 w-auto"
          />
          <span className="font-heading text-2xl font-bold text-primary">
            Melodigos
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="font-medium text-primary hover:text-secondary">
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => setLocale(nextLocale)}
            aria-label={switchLabel}
            className="rounded-lg border border-border px-3 py-2 font-semibold text-primary hover:border-secondary hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {locale === "en" ? t("switchToSwahili") : t("switchToEnglish")}
          </button>
          <Link href="/request-service" className="rounded-lg bg-accent px-5 py-2 font-semibold text-primary">
            {t("requestService")}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLocale(nextLocale)}
            aria-label={switchLabel}
            className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {locale === "en" ? t("switchToSwahili") : t("switchToEnglish")}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="text-2xl text-primary"
            aria-label={t("toggleMenu")}
            aria-expanded={open}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="font-medium text-primary">
                  {t(link.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/request-service" onClick={() => setOpen(false)} className="inline-block rounded-lg bg-accent px-5 py-2 font-semibold text-primary">
                {t("requestService")}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
