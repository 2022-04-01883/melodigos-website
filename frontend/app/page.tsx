import Link from "next/link";

const services = [
  {
    icon: "🧹",
    title: "Home cleaning",
    text: "General cleanliness for every room, so you come home to a fresh space.",
  },
  {
    icon: "🍲",
    title: "Meal preparation",
    text: "Home-cooked meals prepared for you and your family.",
  },
  {
    icon: "🌱",
    title: "Gardening",
    text: "Care for your flowers and vegetable garden, from planting to tidying.",
  },
  {
    icon: "🧺",
    title: "Laundry at home",
    text: "Washing, drying and folding, handled in your own home.",
  },
  {
    icon: "🥂",
    title: "Events assistance",
    text: "Serving drinks, cleaning, and arranging event halls before and after.",
  },
];

const steps = [
  {
    number: "1",
    title: "Tell us what you need",
    text: "Send a request with the service, the place and the time.",
  },
  {
    number: "2",
    title: "We match you",
    text: "Melodigos assigns a registered, independent freelancer for your task.",
  },
  {
    number: "3",
    title: "Relax",
    text: "The work gets done while you rest, work or spend time with family.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
          <h1 className="text-4xl font-bold md:text-6xl">
            Less Burden. More Life
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Busy week? Melodigos sends trusted, registered helpers to your home
            for cleaning, meals, gardening, laundry and events, so you get your
            time back.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/request-service"
              className="rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
            >
              Request a service
            </Link>
            <Link
              href="/services"
              className="rounded-lg border border-white/40 px-8 py-3 font-semibold text-white hover:bg-white/10"
            >
              See our services
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">What we can do for you</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-text-secondary">
          Everyday tasks, handled by people who do them well.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-border bg-white p-6"
            >
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-text-secondary">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold">How it works</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-text-secondary">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/how-it-works"
              className="font-semibold text-secondary hover:underline"
            >
              Learn more about how it works →
            </Link>
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold">Ready to get some time back?</h2>
        <p className="mt-3 text-text-secondary">
          Tell us what you need, and we will take it from there.
        </p>
        <Link
          href="/request-service"
          className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
        >
          Request a service
        </Link>
      </section>
    </>
  );
}
