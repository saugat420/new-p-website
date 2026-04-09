import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { caseStudies } from "@/lib/site-data";

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Case Studies"
          title="Results that show what happens when campaign strategy and conversion design work together."
          description="We focus on the metrics that matter most to service businesses: cost per lead, booked calls, lead quality, and sales opportunity volume."
        />
        <ButtonLink href="#final-cta">Claim Your Growth Audit</ButtonLink>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <article
            key={study.company}
            className="rounded-[1.85rem] border border-white/10 bg-slate-900/70 p-7"
          >
            <div className="inline-flex rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
              {study.metric}
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-white">{study.company}</h3>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-200">
                  Before
                </p>
                <p className="mt-2 text-base leading-7 text-slate-300">{study.before}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  After
                </p>
                <p className="mt-2 text-base leading-7 text-slate-300">{study.after}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
