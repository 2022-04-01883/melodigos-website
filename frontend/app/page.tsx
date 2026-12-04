import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center md:py-36">
          <h1 className="text-4xl font-bold md:text-6xl">
            Less burden. More life.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Making everyday life easier, one task at a time. Melodigos connects
            you with skilled and reliable people for cleaning, meals, gardening,
            laundry and more, so you get your time back.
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

      {/* Closing call to action */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold">We handle the tasks. You enjoy the moments.</h2>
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