import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/site-data";

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto w-full max-w-5xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Answers that remove friction before the conversation starts."
        description="Good FAQ content reduces uncertainty, handles objections early, and helps qualified prospects move with confidence."
        align="center"
      />

      <div className="mt-12 space-y-5">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-[1.6rem] border border-white/10 bg-slate-900/70 p-6 open:border-cyan-300/30"
          >
            <summary className="cursor-pointer list-none text-lg font-semibold text-white">
              <span className="flex items-center justify-between gap-6">
                {faq.question}
                <span className="text-cyan-300 transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
