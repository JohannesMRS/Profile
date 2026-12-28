import type { SectionId } from "@/lib/data";
import type { Text } from "@/lib/i18n";
import T from "../ui/T";

/**
 * Shared section shell. Three parallax layers:
 *  - the 3D canvas (stage 4, fixed behind everything)
 *  - `word`: giant display word, drifts slower (data-speed 0.6)
 *  - children: content at normal speed
 * `side` keeps the content on one half so the 3D object owns the other.
 */
export default function Section({
  id,
  word,
  side = "left",
  children,
  className = "",
}: {
  id: SectionId;
  /** the desk object this section is anchored to, e.g. "the notebook" (documentation; the 3D scene owns it) */
  object: string;
  word: Text;
  side?: "left" | "right";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={`relative min-h-dvh overflow-x-clip px-5 md:px-10 py-28 md:py-40 ${className}`}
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
        <T v={word} />
      </p>
      <div className={`relative md:w-[min(46rem,58%)] ${side === "right" ? "md:ml-auto" : ""}`}>
        {children}
      </div>
    </section>
  );
}

export function Title({ id, children }: { id: string; children: Text }) {
  return (
    <h2
      id={`${id}-title`}
      data-reveal
      className="over-scene font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.92] tracking-[-0.03em] text-balance"
    >
      <T v={children} />
    </h2>
  );
}
