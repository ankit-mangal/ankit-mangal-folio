type StrokeProps = React.SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  filter: "url(#ink)",
};

export function InkArrow(props: StrokeProps) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={2.4}>
        <path d="M112 72C86 70 48 60 26 14" />
        <path d="M14 30L25 12L44 20" />
      </g>
    </svg>
  );
}

export function InkUnderline(props: StrokeProps) {
  return (
    <svg viewBox="0 0 600 28" preserveAspectRatio="none" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={3}>
        <path d="M6 17C120 9 300 7 594 12" />
        <path d="M40 23C190 17 380 17 560 21" />
      </g>
    </svg>
  );
}

export function InkTick(props: StrokeProps) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" {...props}>
      <path {...stroke} strokeWidth={2.6} d="M4 15C7 17 10 20 12 23C15 15 19 9 25 4" />
    </svg>
  );
}
