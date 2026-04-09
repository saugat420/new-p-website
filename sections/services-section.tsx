import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/site-data";

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Everything needed to make paid traffic convert, not just click."
          description="Our service stack is built for business owners who need a complete lead generation engine behind their Meta ad spend."
        />
        <ButtonLink href="#final-cta" variant="secondary">
          Book Your Call
        </ButtonLink>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="group rounded-[1.8rem] border border-white/10 bg-gradient-to-b from-white/8 to-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-400/10 text-sm font-semibold text-cyan-200">
              +
            </div>
            <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-base leading-7 text-slate-300">{service.description}</p>
            <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-300/40 to-transparent opacity-50 transition group-hover:opacity-100" />
          </article>
        ))}
      </div>
    </section>
  );
}
