"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const services = [
  ["Home cleaning", "services.cleaning.title"],
  ["Meal preparation", "services.meals.title"],
  ["Gardening", "services.gardening.title"],
  ["Laundry at home", "services.laundry.title"],
  ["Events assistance", "services.events.title"],
] as const;

const inputStyle =
  "mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20";

export default function RequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const t = useTranslations();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    console.log("Service request:", data); // later: send this to the Django backend
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-white p-8 text-center">
        <div className="text-5xl" aria-hidden="true">✅</div>
        <h2 className="mt-4 text-2xl font-semibold">{t("common.thankYou")}</h2>
        <p className="mt-2 text-text-secondary">{t("requestForm.received")}</p>
        <button onClick={() => setSubmitted(false)} className="mt-6 font-semibold text-secondary hover:underline">
          {t("requestForm.another")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-border bg-white p-6 md:p-8">
      <div>
        <label htmlFor="name" className="font-medium">{t("requestForm.fullName")}</label>
        <input id="name" name="name" type="text" required className={inputStyle} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="font-medium">{t("requestForm.phone")}</label>
          <input id="phone" name="phone" type="tel" required className={inputStyle} />
        </div>
        <div>
          <label htmlFor="email" className="font-medium">{t("requestForm.email")} <span className="text-text-secondary">({t("requestForm.optional")})</span></label>
          <input id="email" name="email" type="email" className={inputStyle} />
        </div>
      </div>
      <div>
        <label htmlFor="service" className="font-medium">{t("requestForm.serviceNeeded")}</label>
        <select id="service" name="service" required defaultValue="" className={inputStyle}>
          <option value="" disabled>{t("requestForm.chooseService")}</option>
          {services.map(([value, key]) => <option key={value} value={value}>{t(key)}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="location" className="font-medium">{t("requestForm.location")}</label>
        <input id="location" name="location" type="text" required className={inputStyle} />
      </div>
      <div>
        <label htmlFor="date" className="font-medium">{t("requestForm.date")}</label>
        <input id="date" name="date" type="date" required className={inputStyle} />
      </div>
      <div>
        <label htmlFor="notes" className="font-medium">{t("requestForm.notes")} <span className="text-text-secondary">({t("requestForm.optional")})</span></label>
        <textarea id="notes" name="notes" rows={4} className={inputStyle} />
      </div>
      <button type="submit" className="w-full rounded-lg bg-accent px-8 py-3 font-semibold text-primary">
        {t("requestForm.submit")}
      </button>
    </form>
  );
}
