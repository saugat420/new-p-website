import { SectionHeading } from "@/components/section-heading";
import { benefits } from "@/lib/site-data";

export function BenefitsSection() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Benefits"
          title="Why this model performs better than disconnected ad management."
          description="The advantage is not just more reach. It is a stronger growth system that compounds over time."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-start gap-4 rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6"
            >
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-semibold text-cyan-200">
                ✓
              </span>
              <p className="text-base leading-7 text-slate-200">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
