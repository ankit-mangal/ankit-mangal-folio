import { education, profile, sideProjects, toolkit } from "@/app/data/profile";
import SectionHeading from "@/components/site/SectionHeading";

export default function Background() {
  return (
    <section id="background" aria-labelledby="background-title" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading id="background-title" title="Toolkit and background" />
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block font-medium text-brand underline decoration-accent/60 decoration-2 underline-offset-[6px] hover:decoration-accent"
          >
            Read my résumé
          </a>
        </div>

        <div className="grid gap-14 sm:grid-cols-2 md:col-span-8">
          <div className="sm:col-span-2">
            <h3 className="font-display text-lg font-semibold text-brand">Toolkit</h3>
            <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {toolkit.map((group) => (
                <div key={group.label}>
                  <dt className="text-sm text-ink-muted">{group.label}</dt>
                  <dd className="mt-1 leading-relaxed">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
              <h3 className="font-display text-lg font-semibold text-brand">Side projects</h3>
              <ul className="mt-5 space-y-5">
                {sideProjects.map((project) => (
                  <li key={project.name}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand underline decoration-accent/60 decoration-2 underline-offset-4 hover:decoration-accent"
                    >
                      {project.name}
                    </a>
                    <p className="mt-1">{project.description}</p>
                    <p className="mt-1 text-sm text-ink-muted">{project.stack.join(", ")}</p>
                  </li>
                ))}
              </ul>
          </div>

          <div>
              <h3 className="font-display text-lg font-semibold text-brand">Education</h3>
              <p className="mt-5">{education.degree}</p>
              <p className="mt-1 text-ink-muted">
                {education.institution}, {education.period}
              </p>
              {education.certifications.map((cert) => (
                <p key={cert} className="mt-3">
                  {cert}
                </p>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
