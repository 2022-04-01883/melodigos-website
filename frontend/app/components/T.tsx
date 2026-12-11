"use client";

import { useTranslations } from "next-intl";

export default function T({ id }: { id: string }) {
  const translate = useTranslations() as (key: string) => string;
  return <>{translate(id)}</>;
}
