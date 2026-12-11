import Link from "next/link";
import T from "../components/T";

const steps = [
  {
    number: "1",
    title: "howItWorks.step1Title",
    text: "howItWorks.step1Description",
  },
  {
    number: "2",
    title: "howItWorks.step2Title",
    text: "howItWorks.step2Description",
  },
  {
    number: "3",
    title: "howItWorks.step3Title",
    text: "howItWorks.step3Description",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl"><T id="howItWorks.heading" /></h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            <T id="howItWorks.intro" />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="space-y-10">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-2xl font-bold text-white">
                {step.number}
              </div>
              <div>
                <h2 className="text-2xl font-semibold"><T id={step.title} /></h2>
                <p className="mt-2 text-text-secondary"><T id={step.text} /></p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/request-service"
            className="inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
          >
            <T id="common.requestService" />
          </Link>
        </div>
      </section>
    </>
  );
}
