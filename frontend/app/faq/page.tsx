import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";

export const metadata: Metadata = {
  title: "FAQ | Melodigos",
  description:
    "Answers to common questions about Melodigos services, bookings, pricing, trust and locations.",
};

const faqs = [
  { category: "faq.servicesCategory", questions: [
    ["faq.serviceQ1", "faq.serviceA1"],
    ["faq.serviceQ2", "faq.serviceA2"],
  ] },
  { category: "faq.requestsCategory", questions: [
    ["faq.requestQ1", "faq.requestA1"],
    ["faq.requestQ2", "faq.requestA2"],
  ] },
  { category: "faq.assistantsCategory", questions: [
    ["faq.assistantQ1", "faq.assistantA1"],
    ["faq.assistantQ2", "faq.assistantA2"],
  ] },
];

export default function FaqPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            <T id="faq.heading" />
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            <T id="faq.intro" />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        {faqs.map((group) => (
          <div key={group.category} className="mb-12">
            <h2 className="text-2xl font-bold"><T id={group.category} /></h2>
            <div className="mt-4 space-y-3">
              {group.questions.map(([question, answer]) => (
                <details
                  key={question}
                  className="group rounded-xl border border-border bg-white p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    <T id={question} />
                    <span className="text-2xl text-secondary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-text-secondary"><T id={answer} /></p>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="rounded-xl bg-primary p-8 text-center text-white">
          <h2 className="text-2xl font-bold"><T id="faq.noAnswerHeading" /></h2>
          <p className="mt-2 text-white/80">
            <T id="faq.noAnswerDescription" />
          </p>
          <Link
            href="/ask-question"
            className="mt-6 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
          >
            <T id="faq.askHere" />
          </Link>
        </div>
      </section>
    </>
  );
}
