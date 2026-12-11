"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const inputStyle =
  "mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20";

export default function QuestionForm() {
  const [submitted, setSubmitted] = useState(false);
  const t = useTranslations();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    console.log("Question:", data); // later: send this to the Django backend
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-white p-8 text-center">
        <div className="text-5xl" aria-hidden="true">✅</div>
        <h2 className="mt-4 text-2xl font-semibold">{t("common.thankYou")}</h2>
        <p className="mt-2 text-text-secondary">{t("askQuestion.received")}</p>
        <button onClick={() => setSubmitted(false)} className="mt-6 font-semibold text-secondary hover:underline">
          {t("askQuestion.another")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-border bg-white p-6 md:p-8">
      <div>
        <label htmlFor="question" className="font-medium">{t("askQuestion.question")}</label>
        <textarea id="question" name="question" rows={6} maxLength={1000} required className={inputStyle} />
      </div>
      <button type="submit" className="w-full rounded-lg bg-accent px-8 py-3 font-semibold text-primary">
        {t("askQuestion.submit")}
      </button>
    </form>
  );
}
