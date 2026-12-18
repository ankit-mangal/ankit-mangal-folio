import { Fragment } from "react";
import { caseStudies } from "@/app/data/profile";
import SectionHeading from "@/components/site/SectionHeading";

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading
            id="work-title"
            title="Selected work"
            intro="Client projects from the last few years: what was asked, what I did, and what changed afterwards."
          />
        </div>

        <div className="md:col-span-8">
          {caseStudies.map((study, index) => (
            <Fragment key={study.slug}>
            {index > 0 && <hr className="ink-rule my-14" />}
            <article aria-labelledby={`${study.slug}-title`}>
              <p className="text-sm text-ink-muted">{study.client}</p>
              <h3
                id={`${study.slug}-title`}
                className="mt-2 font-display text-2xl leading-tight font-semibold tracking-tight text-balance text-brand sm:text-[1.75rem]"
              >
                {study.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{study.role}</p>
              <p className="mt-5 max-w-[62ch] leading-relaxed">{study.summary}</p>

              {study.outcomes.length > 0 && (
              <dl className="mt-8 grid grid-cols-3 gap-4 sm:gap-6">
                {study.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <dt className="sr-only">{outcome.label}</dt>
                    <dd>
                      <span className="block font-display text-3xl font-semibold text-accent sm:text-4xl">
                        {outcome.value}
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-ink-muted sm:text-sm">{outcome.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              )}

              <p className="mt-8 text-sm text-ink-muted">Built with {study.stack.join(", ")}</p>
            </article>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
