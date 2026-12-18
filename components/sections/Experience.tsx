import { roles } from "@/app/data/profile";
import SectionHeading from "@/components/site/SectionHeading";

export default function Experience({ years }: { years: number }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading
            id="experience-title"
            title="Experience"
            intro={`${years}+ years building frontends, from enterprise retail to early-stage products.`}
          />
        </div>

        <ol data-timeline className="relative md:col-span-8">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-brand/15" />
          <span
            aria-hidden="true"
            data-timeline-line
            className="absolute top-2 bottom-2 left-[4.5px] w-[2px] origin-top rounded-full bg-brand"
          />
          {roles.map((role) => (
            <li key={role.company} className="relative pb-14 pl-10 last:pb-0">
              <span aria-hidden="true" className="absolute top-2 left-0 size-3 rounded-full border-2 border-brand bg-paper" />
              <p className="text-sm text-ink-muted">
                <time dateTime={role.start}>{role.period}</time>
                <span className="px-2" aria-hidden="true">/</span>
                {role.location}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-brand sm:text-2xl">
                {role.position},{" "}
                {role.companyUrl ? (
                  <a
                    href={role.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-accent/60 decoration-2 underline-offset-4 hover:decoration-accent"
                  >
                    {role.company}
                  </a>
                ) : (
                  role.company
                )}
              </h3>
              <p className="mt-3">{role.summary}</p>
              <ul className="mt-4 space-y-2">
                {role.highlights.map((item) => (
                  <li key={item} className="relative pl-5 leading-relaxed before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-brand/50">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
