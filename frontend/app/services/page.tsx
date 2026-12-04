import Link from "next/link";

const services = [
  {
    icon: "🧹",
    title: "Home cleaning",
    text: "General cleanliness for every room, so you come home to a fresh space.",
    includes: ["Sweeping and mopping", "Dusting and surfaces", "Kitchen and bathroom cleaning"],
  },
  {
    icon: "🍲",
    title: "Meal preparation",
    text: "Home-cooked meals prepared for you and your family.",
    includes: ["Daily or weekly meals", "Prepared in your kitchen", "Kitchen left clean"],
  },
  {
    icon: "🌱",
    title: "Gardening",
    text: "Care for your flowers and vegetable garden, from planting to tidying.",
    includes: ["Planting and watering", "Weeding and pruning", "Flower and vegetable beds"],
  },
  {
    icon: "🧺",
    title: "Laundry at home",
    text: "Washing, drying and folding, handled in your own home.",
    includes: ["Washing and drying", "Folding and sorting", "Ironing on request"],
  },
  {
    icon: "🥂",
    title: "Events assistance",
    text: "Serving drinks, cleaning, and arranging event halls before and after.",
    includes: ["Serving drinks and guests", "Hall arrangement", "Cleaning after the event"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Our Services</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Everyday tasks, handled by trusted, registered people who do them well.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-border bg-white p-6"
            >
              <div className="text-4xl">{service.icon}</div>
              <h2 className="mt-4 text-2xl font-semibold">{service.title}</h2>
              <p className="mt-2 text-text-secondary">{service.text}</p>
              <ul className="mt-4 space-y-1">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-secondary">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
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