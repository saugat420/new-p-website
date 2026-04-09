import { SectionHeading } from "@/components/section-heading";
import { painPoints } from "@/lib/site-data";

export function ProblemSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="The Bottlenecks"
        title="Most businesses are not losing because ads do not work. They are losing because the system around the ads is weak."
        description="When the funnel is unclear, the offer is vague, and follow-up is inconsistent, more budget simply means more leakage."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {painPoints.map((item, index) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.38)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-400/10 text-sm font-semibold text-rose-200">
              0{index + 1}
            </div>
            <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-base leading-7 text-slate-300">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
