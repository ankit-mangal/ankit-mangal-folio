export default function SectionHeading({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="md:sticky md:top-28">
      <h2 id={id} className="font-display text-3xl font-semibold tracking-tight text-brand sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-[40ch] text-ink-muted">{intro}</p>}
    </div>
  );
}
