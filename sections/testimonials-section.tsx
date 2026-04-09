import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Credibility that lowers skepticism and moves serious prospects closer to action."
          description="Decision-makers want reassurance that the strategy is real, the reporting is clear, and the agency understands business outcomes."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-[1.85rem] border border-white/10 bg-slate-900/80 p-7"
            >
              <p className="text-lg leading-8 text-slate-100">“{testimonial.quote}”</p>
              <div className="mt-8">
                <p className="text-base font-semibold text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-400">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
