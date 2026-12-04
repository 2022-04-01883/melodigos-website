import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "../data/faqs";

export const metadata: Metadata = {
  title: "FAQ | Melodigos",
  description:
    "Answers to common questions about Melodigos services, bookings, pricing, trust and locations.",
};

export default function FaqPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Everything you may want to know before requesting a service.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        {faqs.map((group) => (
          <div key={group.category} className="mb-12">
            <h2 className="text-2xl font-bold">{group.category}</h2>
            <div className="mt-4 space-y-3">
              {group.questions.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-xl border border-border bg-white p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span className="text-2xl text-secondary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-text-secondary">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="rounded-xl bg-primary p-8 text-center text-white">
          <h2 className="text-2xl font-bold">Cannot find your answer?</h2>
          <p className="mt-2 text-white/80">
            Ask us here and our team will reply
          </p>
          <Link
            href="/ask-question"
            className="mt-6 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
          >
            Ask here
          </Link>
        </div>
      </section>
    </>
  );
}