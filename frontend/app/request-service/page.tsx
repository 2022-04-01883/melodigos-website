import type { Metadata } from "next";
import RequestForm from "../components/RequestForm";

export const metadata: Metadata = {
  title: "Request a Service | Melodigos",
  description:
    "Tell Melodigos what you need and we will match you with a trusted freelancer.",
};

export default function RequestServicePage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Request a Service</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Tell us what you need. It takes about a minute, and we will contact
            you to confirm.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <RequestForm />
      </section>
    </>
  );
}