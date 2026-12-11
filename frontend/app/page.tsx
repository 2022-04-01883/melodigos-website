import Link from "next/link";
import Image from "next/image";
import T from "./components/T";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-x-0 bottom-0 top-12">
          <Image
            src="/images/hero-service-team.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%] opacity-50"
          />
        </div>
        <div className="absolute inset-0 bg-primary/65" />

        <div className="relative mx-auto max-w-6xl px-4 py-24 text-center md:py-36">
          <h1 className="text-4xl font-bold md:text-6xl">
            <T id="home.heading" />
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            <T id="home.description" />
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/request-service"
              className="rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
            >
              <T id="common.requestService" />
            </Link>
            <Link
              href="/services"
              className="rounded-lg border border-white/40 px-8 py-3 font-semibold text-white hover:bg-white/10"
            >
              <T id="home.seeServices" />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h2 className="text-3xl font-bold">
          <T id="home.closingHeading" />
        </h2>
        <p className="mt-3 text-text-secondary">
          <T id="home.closingDescription" />
        </p>
        <Link
          href="/request-service"
          className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
        >
          <T id="common.requestService" />
        </Link>
      </section>
    </>
  );
}
