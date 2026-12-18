import Image from "next/image";
import { profile } from "@/app/data/profile";
import { InkArrow } from "@/components/ink/Strokes";
import cozyCoder from "@/public/cozy-coder.png";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-6xl gap-14 px-5 pt-32 pb-24 sm:px-8 sm:pt-40 md:grid-cols-12 md:items-center md:gap-10 md:pb-32"
    >
      <div className="md:col-span-7">
        <p data-hero data-hero-fade className="flex items-center gap-2.5 text-sm text-ink-muted">
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/50 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
          </span>
          {profile.availability}
        </p>

        <h1 id="hero-title" className="mt-7">
          <span data-hero data-hero-fade className="block text-lg text-ink-muted">
            {profile.name}, {profile.role.toLowerCase()}
          </span>
          <span
            data-hero
            data-hero-title
            className="mt-3 block font-display text-[clamp(2.6rem,6.4vw,5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-brand"
          >
            {profile.headline}
          </span>
        </h1>

        <p data-hero data-hero-fade className="mt-7 max-w-[56ch] text-lg leading-relaxed text-ink">
          {profile.intro}
        </p>

        <div data-hero data-hero-fade className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href="#contact"
            className="rounded-full bg-brand px-6 py-3 font-medium text-paper transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-ink active:translate-y-0"
          >
            Start a project
          </a>
          <a
            href="#work"
            className="font-medium text-brand underline decoration-accent/60 decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent"
          >
            See selected work
          </a>
        </div>
      </div>

      <figure className="mx-auto w-full max-w-sm md:col-span-5 md:mr-0 md:max-w-md">
        <div data-hero data-hero-avatar>
          <Image
            src={cozyCoder}
            alt="Illustration of Ankit Mangal on a beanbag with a laptop, headphones, a plant and a coffee"
            priority
            sizes="(min-width: 768px) 28rem, 24rem"
            className="h-auto w-full"
          />
        </div>
        <figcaption data-hero className="mt-2 flex items-start justify-center gap-2 text-brand">
          <InkArrow data-hero-note className="-mt-3 w-14 shrink-0 text-accent" />
          <span data-hero-note-text className="font-hand text-xl leading-snug -rotate-2">
            {profile.location}, working across time zones
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
