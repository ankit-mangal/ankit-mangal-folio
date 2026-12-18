import { services } from "@/app/data/profile";
import { InkTick } from "@/components/ink/Strokes";
import SectionHeading from "@/components/site/SectionHeading";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading
            id="services-title"
            title="How I can help"
            intro="Hire me for a defined project or as an extra senior engineer on your team."
          />
        </div>

        <div className="md:col-span-8">
          <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.title}>
                <InkTick className="size-7 text-accent" />
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-brand">{service.title}</h3>
                <p className="mt-2 leading-relaxed">{service.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-14 text-ink-muted">
            Not sure which fits?{" "}
            <a href="#contact" className="font-medium text-brand underline decoration-accent/60 decoration-2 underline-offset-4 hover:decoration-accent">
              Describe the problem
            </a>{" "}
            and I&apos;ll suggest where to start.
          </p>
        </div>
      </div>
    </section>
  );
}
