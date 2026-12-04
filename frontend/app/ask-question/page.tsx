import type { Metadata } from "next";
import QuestionForm from "../components/QuestionForm";

export const metadata: Metadata = {
  title: "Ask a Question | Melodigos",
  description: "Send your question to the Melodigos team and get a reply.",
};

export default function AskQuestionPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Ask a Question</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Write your question below and our team will reply as soon as possible.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <QuestionForm />
      </section>
    </>
  );
}