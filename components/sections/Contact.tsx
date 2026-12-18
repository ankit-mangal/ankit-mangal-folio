import { profile } from "@/app/data/profile";
import { InkUnderline } from "@/components/ink/Strokes";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";

const link = "underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:decoration-paper";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="rounded-[1.75rem] bg-brand p-6 text-paper sm:p-10 md:p-14">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="contact-title" className="inline-block font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Tell me what you&apos;re building.
              <InkUnderline data-contact-underline className="mt-2 block h-4 w-full text-accent" />
            </h2>
            <p className="mt-6 max-w-[42ch] leading-relaxed text-paper/85">
              Freelance builds, migrations, performance audits or a full-time role. A few lines about the project
              and your timeline are enough to start. {profile.responseTime}
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="text-sm text-paper/70">Email</p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${profile.email}`} className={`text-lg font-medium ${link}`}>
                    {profile.email}
                  </a>
                  <CopyEmail email={profile.email} />
                </div>
              </div>
              <div>
                <p className="text-sm text-paper/70">Elsewhere</p>
                <p className="mt-1 flex gap-5">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                    LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
                    GitHub
                  </a>
                </p>
              </div>
              <div>
                <p className="text-sm text-paper/70">Time zone</p>
                <p className="mt-1">{profile.timezone}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
