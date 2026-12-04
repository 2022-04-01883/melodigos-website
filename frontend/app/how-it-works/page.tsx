import Link from "next/link";

const steps = [
  {
    number: "1",
    title: "Tell us what you need",
    text: "Send a request with the service you want, the place and the time. It takes only a minute.",
  },
  {
    number: "2",
    title: "We match you",
    text: "Melodigos assigns a registered, independent freelancer who is right for your task.",
  },
  {
    number: "3",
    title: "Relax",
    text: "The work gets done while you rest, work or spend time with your family.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">How It Works</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Getting help at home should be simple. Here is how it works.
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
                <h2 className="text-2xl font-semibold">{step.title}</h2>
                <p className="mt-2 text-text-secondary">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/request-service"
            className="inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
          >
            Request a service
          </Link>
        </div>
      </section>
    </>
  );
}