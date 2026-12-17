import { ABOUT, ABOUT_PHOTO, ACHIEVEMENTS, CONTACT, ORGANIZATIONS, PROJECTS, SKILLS, STACK } from "@/lib/data";
import Section, { Title } from "./Section";
import ProjectDialog from "../ui/ProjectDialog";
import Lightbox from "../ui/Lightbox";

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="home-title" className="relative flex min-h-dvh flex-col justify-end px-5 md:px-10 pb-14 pt-28 outline-none">
      <h1 id="home-title" className="font-display leading-[0.82] tracking-[-0.045em]">
        <span data-intro style={{ "--i": 0 } as React.CSSProperties} data-speed="0.75" className="block text-[clamp(4.5rem,17vw,17rem)]">
          Johannes
        </span>
        <span data-intro style={{ "--i": 1 } as React.CSSProperties} data-speed="0.9" className="block pl-[8vw] italic text-[clamp(4.5rem,17vw,17rem)]">
          Sibarani<span className="text-lamp">.</span>
        </span>
      </h1>
      <div className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <p data-intro style={{ "--i": 2 } as React.CSSProperties} className="max-w-[44ch] text-muted">
          Web developer from Medan. I care more about clean code than a thousand lines of it — and I break every problem
          into small, honest pieces.
        </p>
        <a data-intro style={{ "--i": 3 } as React.CSSProperties} href="#skills" className="group inline-flex min-h-11 items-center gap-3 text-xs uppercase tracking-[0.12em]">
          Turn on the lamp
          <span aria-hidden="true" className="inline-block transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-1">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <Section id="skills" object="the notebook" word="notes">
      <Title id="skills">What I can do, written down.</Title>
      <ol data-reveal-stagger className="mt-14">
        {SKILLS.map((s) => (
          <li key={s.title} className="grid gap-2 border-t border-line py-7 md:grid-cols-[14rem_1fr] md:gap-8">
            <div>
              <h3 className="font-display text-2xl leading-tight">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.desc}</p>
            </div>
            <p className="text-sm leading-7 md:pt-1">
              {s.items.map((it, i) => (
                <span key={it}>
                  {it}
                  {i < s.items.length - 1 && <span className="mx-2 text-lamp-dim">/</span>}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Stack() {
  return (
    <Section id="stack" object="the keyboard" word="keys" side="right">
      <Title id="stack">Tools under my fingers.</Title>
      <div className="mt-14 space-y-10">
        {STACK.map((g) => (
          <div key={g.category}>
            <h3 className="text-xs uppercase tracking-[0.12em] text-muted">{g.category}</h3>
            <ul data-reveal-stagger className="mt-4 flex flex-wrap gap-2.5">
              {g.items.map((t) => (
                <li key={t.name}>
                  <kbd
                    title={t.note}
                    className="inline-flex flex-col rounded-[3px] border border-line border-b-[3px] bg-surface px-3.5 pb-1.5 pt-2 font-mono text-sm transition-transform duration-[var(--dur-micro)] hover:translate-y-0.5 hover:border-b hover:border-lamp-dim"
                  >
                    {t.name}
                    <span className="text-[11px] text-muted">{t.note}</span>
                  </kbd>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" object="the monitor" word="work">
      <Title id="projects">Things I&apos;ve shipped.</Title>
      <ul data-reveal-stagger className="mt-14 border-b border-line">
        {PROJECTS.map((p, i) => (
          <li key={p.title}>
            <ProjectDialog p={p} index={i} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Organization() {
  return (
    <Section id="organization" object="the corkboard" word="people" side="right">
      <Title id="organization">Where I learned to lead.</Title>
      <ol className="mt-14 space-y-16">
        {ORGANIZATIONS.map((o, i) => (
          <li key={o.period} data-reveal className="grid gap-6 sm:grid-cols-[10rem_1fr]">
            <Lightbox
              images={o.images}
              title={`${o.role}, ${o.period}`}
              className={`aspect-[4/5] w-40 border-[6px] border-b-[22px] border-fg/90 shadow-2xl ${i % 2 ? "rotate-2" : "-rotate-2"}`}
            />
            <div>
              <p className="text-xs tabular-nums text-lamp">{o.period}</p>
              <h3 className="mt-2 font-display text-3xl leading-tight">{o.role}</h3>
              <p className="mt-1 text-sm text-muted">{o.name}</p>
              <p className="mt-4 max-w-[60ch] text-sm text-muted">{o.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" object="the shelf" word="proof">
      <Title id="achievements">Paper trail.</Title>
      <ul data-reveal-stagger className="mt-14">
        {ACHIEVEMENTS.map((a) => (
          <li key={a.title} className="grid grid-cols-[4.5rem_1fr] gap-x-5 gap-y-3 border-t border-line py-7 sm:grid-cols-[4ch_1fr_4.5rem] sm:gap-x-8">
            <span className="hidden text-xs tabular-nums text-lamp sm:block sm:pt-1.5">{a.year}</span>
            <Lightbox images={a.images} title={a.title} className="row-span-2 aspect-[4/3] w-[4.5rem] sm:order-last sm:row-span-1" />
            <div>
              <h3 className="font-display text-2xl leading-tight">{a.title}</h3>
              <p className="mt-1 text-xs text-muted">
                <span className="text-lamp sm:hidden">{a.year} · </span>
                {a.issuer}
              </p>
              <p className="mt-3 max-w-[60ch] text-sm text-muted">{a.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" object="the photo frame" word="me" side="right">
      <Title id="about">The person behind the desk.</Title>
      <div className="mt-14 grid gap-10 sm:grid-cols-[13rem_1fr]">
        <figure data-reveal data-portrait>
          <div className="group relative aspect-[4/5] overflow-hidden border border-line bg-surface">
            {/* Pixel portrait; the real photo fades in on hover/focus */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ABOUT_PHOTO.src} alt={ABOUT_PHOTO.alt} width={400} height={500} loading="lazy" className="h-full w-full object-cover [image-rendering:pixelated]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ABOUT_PHOTO.real}
              alt=""
              width={400}
              height={500}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          </div>
          <figcaption className="mt-3 text-xs text-muted">{ABOUT_PHOTO.caption}</figcaption>
        </figure>
        <dl data-reveal-stagger className="space-y-7">
          {ABOUT.map((a, i) => (
            <div key={a.t}>
              <dt className="text-xs uppercase tracking-[0.12em] text-muted">{a.t}</dt>
              <dd className={`mt-1.5 ${i === 0 ? "font-display text-2xl leading-snug" : "text-sm"}`}>{a.p}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function Contact() {
  const email = CONTACT.find((c) => c.href.startsWith("mailto:"));
  return (
    <footer id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative z-10 flex min-h-dvh flex-col justify-between px-5 md:px-10 pt-40 pb-10 outline-none">
      <div>
        <p data-reveal className="text-xs uppercase tracking-[0.12em] text-muted">
          <span aria-hidden="true" className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-lamp-dim" />
          the lamp goes off
        </p>
        <h2 id="contact-title" data-reveal className="mt-4 font-display text-[clamp(3.5rem,13vw,13rem)] leading-[0.85] tracking-[-0.045em]">
          Let&apos;s <span className="italic">talk</span>
          <span className="text-lamp">.</span>
        </h2>
        {email && (
          <a
            data-reveal
            href={email.href}
            className="mt-10 inline-block break-all font-display text-[clamp(1.5rem,3.5vw,2.75rem)] underline decoration-lamp decoration-1 underline-offset-8 transition-colors hover:text-lamp"
          >
            {email.text}
          </a>
        )}
      </div>
      <div className="mt-24 flex flex-col gap-6 border-t border-line pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 uppercase tracking-[0.12em]">
          {CONTACT.filter((c) => !c.href.startsWith("mailto:")).map((c) => (
            <li key={c.label}>
              <a href={c.href} {...ext(c.href)} className="inline-flex min-h-11 items-center hover:text-lamp">
                {c.label} ↗<span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-muted">© {new Date().getFullYear()} Johannes Mario Rafael Sibarani · Medan</p>
      </div>
    </footer>
  );
}
