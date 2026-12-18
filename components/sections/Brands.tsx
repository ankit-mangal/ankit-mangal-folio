import { Fragment } from "react";
import { brands } from "@/app/data/profile";

export default function Brands() {
  return (
    <section aria-labelledby="brands-title" className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <hr className="ink-rule" />
      <div className="py-10 sm:py-12">
        <h2 id="brands-title" className="text-sm text-ink-muted">
          {brands.note}
        </h2>
        <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 font-display text-2xl font-semibold tracking-tight text-brand sm:gap-x-7 sm:text-4xl">
          {brands.names.map((name, index) => (
            <Fragment key={name}>
              {index > 0 && (
                <li aria-hidden="true" className="text-accent">
                  <svg viewBox="0 0 20 20" className="size-3 sm:size-4">
                    <path d="M10 0Q10 10 20 10Q10 10 10 20Q10 10 0 10Q10 10 10 0Z" fill="currentColor" />
                  </svg>
                </li>
              )}
              <li>{name}</li>
            </Fragment>
          ))}
        </ul>
      </div>
      <hr className="ink-rule" />
    </section>
  );
}
