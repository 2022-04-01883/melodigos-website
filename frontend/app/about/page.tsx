import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";

export const metadata: Metadata = {
  title: "About | Melodigos",
  description:
    "Melodigos is a task assistance company connecting people with skilled and reliable individuals who make everyday life easier.",
};

const sections = [
  {
    title: "about.whoWeAre",
    paragraphs: ["about.who1", "about.who2", "about.who3", "about.who4"],
  },
  {
    title: "about.whatWeDo",
    paragraphs: ["about.what1", "about.what2", "about.what3", "about.what4"],
  },
  {
    title: "about.why",
    paragraphs: ["about.why1", "about.why2", "about.why3", "about.why4"],
  },
  {
    title: "about.commitment",
    paragraphs: ["about.commitment1", "about.commitment2"],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page title */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24">
          <p className="font-semibold uppercase tracking-widest text-accent">
            <T id="about.eyebrow" />
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            <T id="about.heading" />
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            <T id="about.intro" />
          </p>
        </div>
      </section>

      {/* Story sections */}
      {sections.map((section, index) => (
        <section
          key={section.title}
          className={index % 2 === 0 ? "bg-background" : "bg-white"}
        >
          <div className="mx-auto max-w-3xl px-4 py-14">
            <h2 className="text-3xl font-bold"><T id={section.title} /></h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-text-secondary">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}><T id={paragraph} /></p>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Closing line */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-2xl font-bold md:text-3xl">
            <T id="about.closing" />
          </p>
          <Link
            href="/request-service"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
          >
            <T id="common.requestService" />
          </Link>
        </div>
      </section>
    </>
  );
}
