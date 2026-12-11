import Link from "next/link";
import T from "../components/T";

const services = [
  {
    icon: "🧹",
    title: "services.cleaning.title",
    text: "services.cleaning.description",
    includes: ["services.cleaning.sweeping", "services.cleaning.dusting", "services.cleaning.kitchen"],
  },
  {
    icon: "🍲",
    title: "services.meals.title",
    text: "services.meals.description",
    includes: ["services.meals.daily", "services.meals.kitchen", "services.meals.cleanKitchen"],
  },
  {
    icon: "🌱",
    title: "services.gardening.title",
    text: "services.gardening.description",
    includes: ["services.gardening.planting", "services.gardening.weeding", "services.gardening.beds"],
  },
  {
    icon: "🧺",
    title: "services.laundry.title",
    text: "services.laundry.description",
    includes: ["services.laundry.washing", "services.laundry.folding", "services.laundry.ironing"],
  },
  {
    icon: "🥂",
    title: "services.events.title",
    text: "services.events.description",
    includes: ["services.events.serving", "services.events.arrangement", "services.events.cleaning"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl"><T id="services.heading" /></h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            <T id="services.intro" />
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
              <h2 className="mt-4 text-2xl font-semibold"><T id={service.title} /></h2>
              <p className="mt-2 text-text-secondary"><T id={service.text} /></p>
              <ul className="mt-4 space-y-1">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-secondary">✓</span>
                    <T id={item} />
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
            <T id="common.requestService" />
          </Link>
        </div>
      </section>
    </>
  );
}
