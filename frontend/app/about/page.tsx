import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Melodigos",
  description:
    "Melodigos is a task assistance company connecting people with skilled and reliable individuals who make everyday life easier.",
};

const sections = [
  {
    title: "Who We Are",
    paragraphs: [
      "MELODIGOS is a task assistance company dedicated to making everyday life easier by connecting people with skilled and reliable individuals who can help them accomplish tasks that require time, effort, and practical skills.",
      "Inspired by the honeyguide bird, known for guiding people toward what they need, MELODIGOS was founded on the belief that everyone deserves access to the right assistance when they need it.",
      "We understand that balancing professional responsibilities, family commitments, and household activities can be challenging. Many people want to maintain clean, comfortable, and beautiful homes while enjoying time for themselves and their loved ones, but demanding schedules and everyday responsibilities often make this difficult.",
      "That is where we come in.",
    ],
  },
  {
    title: "What We Do",
    paragraphs: [
      "We connect individuals and families with task assistants who provide practical support with everyday domestic responsibilities.",
      "Our services include home cleaning, deep cleaning, laundry, ironing, dishwashing, meal preparation, gardening, watering plants, and other household tasks.",
      "Beyond domestic assistance, MELODIGOS also provides a foundation for temporary, skill-based support for activities such as event assistance and other tasks that individuals, families, and businesses may need help completing.",
      "Whether a task takes a few hours, a full day, or several days, our goal is to make accessing the assistance you need easier and more convenient.",
    ],
  },
  {
    title: "Why MELODIGOS?",
    paragraphs: [
      "We believe that people should not have to sacrifice their rest, family time, or personal well-being because of everyday responsibilities.",
      "At the same time, we recognize that many people have valuable practical skills and the willingness to work but need opportunities to put those skills to use.",
      "MELODIGOS brings these two needs together.",
      "We create a connection between people who need assistance and people who are capable of providing it, making everyday tasks easier while creating opportunities through skills and service.",
    ],
  },
  {
    title: "Our Commitment",
    paragraphs: [
      "We are committed to making assistance more accessible, convenient, and dependable.",
      "Through every connection we create and every task we help accomplish, we aim to reduce everyday burdens, create opportunities, and contribute to better living experiences.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page title */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24">
          <p className="font-semibold uppercase tracking-widest text-accent">
            About MELODIGOS
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Less burden. More life.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Making everyday life easier, one task at a time.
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
            <h2 className="text-3xl font-bold">{section.title}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-text-secondary">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Closing line */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-2xl font-bold md:text-3xl">
            MELODIGOS: We handle the tasks. You enjoy the moments.
          </p>
          <Link
            href="/request-service"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
          >
            Request a service
          </Link>
        </div>
      </section>
    </>
  );
}