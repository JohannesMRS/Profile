import type { SectionId } from "@/lib/data";

/**
 * Shared section shell. Three parallax layers:
 *  - the 3D canvas (stage 4, fixed behind everything)
 *  - `word`: giant display word, drifts slower (data-speed 0.6)
 *  - children: content at normal speed
 * `side` keeps the content on one half so the 3D object owns the other.
 */
export default function Section({
  id,
  object,
  word,
  side = "left",
  children,
  className = "",
}: {
  id: SectionId;
  /** the desk object this section is anchored to, e.g. "the notebook" */
  object: string;
  word: string;
  side?: "left" | "right";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={`relative min-h-dvh overflow-x-clip px-5 md:px-10 py-28 md:py-40 outline-none ${className}`}
    >
      {/* Scrim: darkens the 3D scene behind the text column so copy always reads. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 hidden w-[70%] md:block ${side === "left" ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l"} from-bg/90 via-bg/60 to-transparent`}
      />
      <p
        aria-hidden="true"
        data-speed="0.6"
        className={`pointer-events-none absolute top-24 select-none font-display italic leading-[0.8] tracking-[-0.04em] text-fg/[0.045] text-[clamp(6rem,24vw,22rem)] whitespace-nowrap ${side === "left" ? "right-[-4vw]" : "left-[-4vw]"}`}
      >
        {word}
      </p>
      <div className={`relative md:w-[min(46rem,58%)] ${side === "right" ? "md:ml-auto" : ""}`}>
        <p className="text-xs uppercase tracking-[0.12em] text-muted tabular-nums" data-reveal>
          <span aria-hidden="true" className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-lamp shadow-[0_0_10px_var(--color-lamp)]" />
          on the desk: {object}
        </p>
        {children}
      </div>
    </section>
  );
}

export function Title({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={`${id}-title`}
      data-reveal
      className="mt-4 font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.92] tracking-[-0.03em] text-balance"
    >
      {children}
    </h2>
  );
}
