import type { Metadata } from "next";
import QuestionForm from "../components/QuestionForm";
import T from "../components/T";

export const metadata: Metadata = {
  title: "Ask a Question | Melodigos",
  description: "Send your question to the Melodigos team and get a reply.",
};

export default function AskQuestionPage() {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold md:text-5xl"><T id="askQuestion.heading" /></h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            <T id="askQuestion.intro" />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <QuestionForm />
      </section>
    </>
  );
}
