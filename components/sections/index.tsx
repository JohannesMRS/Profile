import { ABOUT, ABOUT_PHOTO, ACHIEVEMENTS, CONTACT, ORGANIZATIONS, PROJECTS, SKILLS, STACK } from "@/lib/data";
import Section, { Title } from "./Section";
import ProjectDialog from "../ui/ProjectDialog";
import MemoryBoard from "@/components/ui/MemoryBoard";

import Lightbox from "../ui/Lightbox";
import T from "../ui/T";

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="home-title" className="relative flex min-h-dvh flex-col justify-end px-5 md:px-10 pb-14 pt-28">
      {/* Scrim: the name sits over the monitor, so fade the scene out under the type (both themes). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg from-5% via-bg/65 via-50% to-transparent to-85%" />
      <h1 id="home-title" translate="no" className="over-scene relative font-display leading-[0.82] tracking-[-0.045em]">
        <span data-intro style={{ "--i": 0 } as React.CSSProperties} data-speed="0.75" className="block text-[clamp(4.5rem,17vw,17rem)]">
          Johannes
        </span>
        <span data-intro style={{ "--i": 1 } as React.CSSProperties} data-speed="0.9" className="block pl-[8vw] italic text-[clamp(4.5rem,17vw,17rem)]">
          Sibarani<span className="text-lamp">.</span>
        </span>
      </h1>
      <div className="relative mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <p data-intro style={{ "--i": 2 } as React.CSSProperties} className="over-scene max-w-[44ch] text-muted">
          <T v={{ en: "Web developer from Medan who breaks every problem into small, honest pieces.", id: "Web developer dari Medan yang memecah setiap masalah menjadi bagian kecil yang jujur." }} />
        </p>
        <a data-intro style={{ "--i": 3 } as React.CSSProperties} href="#skills" className="group inline-flex min-h-11 items-center gap-3 text-xs">
          <span className="border-b border-lamp pb-0.5 transition-colors duration-[var(--dur-micro)] group-hover:text-lamp">{/* By day the lamp is already off, so the call points at the next desk object instead. Chosen by CSS on <html data-theme>. */}
            <span className="[:root[data-theme=light]_&]:hidden"><T v={{ en: "Turn on the lamp", id: "Nyalakan lampunya" }} /></span>
            <span className="hidden [:root[data-theme=light]_&]:inline"><T v={{ en: "Open the notebook", id: "Buka catatannya" }} /></span></span>
        </a>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <Section id="skills" object="the notebook" word={{ en: "notes", id: "catatan" }}>
      <Title id="skills">{{ en: "What I can do, written down.", id: "Yang bisa saya kerjakan, tertulis." }}</Title>
      <ol data-reveal-stagger className="mt-14">
        {SKILLS.map((s) => (
          <li key={s.title.en} className="grid gap-2 border-t border-line py-7 md:grid-cols-[14rem_1fr] md:gap-8">
            <div>
              <h3 className="font-display text-2xl leading-tight"><T v={s.title} /></h3>
              <p className="mt-1 text-sm text-muted"><T v={s.desc} /></p>
            </div>
            <p className="text-sm leading-7 md:pt-1">
              {s.items.map((it, i) => (
                <span key={it.en}>
                  <T v={it} />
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
    <Section id="stack" object="the keyboard" word={{ en: "keys", id: "tuts" }} side="right">
      <Title id="stack">{{ en: "Tools under my fingers.", id: "Alat di ujung jari saya." }}</Title>
      <div className="mt-14 space-y-10">
        {STACK.map((g) => (
          <div key={g.category}>
            <h3 className="text-xs text-muted">{g.category}</h3>
            <ul data-reveal-stagger className="mt-4 flex flex-wrap gap-2.5">
              {g.items.map((t) => (
                <li key={t.name}>
                  <kbd translate="no"
                    className="inline-flex flex-col rounded-[3px] border border-line border-b-[3px] bg-surface px-3.5 pb-1.5 pt-2 font-mono text-sm transition-transform duration-[var(--dur-micro)] hover:translate-y-0.5 hover:border-b hover:border-lamp-dim"
                  >
                    {t.name}
                    <span className="text-[11px] text-muted" translate="yes"><T v={t.note} /></span>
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
    <Section id="projects" object="the monitor" word={{ en: "work", id: "karya" }}>
      <Title id="projects">{{ en: "Things I've shipped.", id: "Yang sudah saya rilis." }}</Title>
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
    <Section id="organization" object="the corkboard" word={{ en: "people", id: "orang" }} side="right">
      <Title id="organization">{{ en: "Where I learned to lead.", id: "Tempat saya belajar memimpin." }}</Title>
      <ol className="mt-14 space-y-16">
        {ORGANIZATIONS.map((o, i) => (
          <li key={o.period} data-reveal className="grid gap-6 sm:grid-cols-[10rem_1fr]">
            <MemoryBoard
              images={o.images}
              title={{ en: `${o.role.en}, ${o.period}`, id: `${o.role.id}, ${o.period}` }}
              period={o.period}
              className={`aspect-[4/5] w-40 border-[6px] border-b-[22px] border-paper shadow-2xl ${i % 2 ? "rotate-2" : "-rotate-2"}`}
            />
            <div>
              <p className="text-xs tabular-nums text-lamp">{o.period}</p>
              <h3 className="mt-2 font-display text-3xl leading-tight"><T v={o.role} /></h3>
              <p className="mt-1 text-sm text-muted">{o.name}</p>
              <p className="mt-4 max-w-[60ch] text-sm text-muted"><T v={o.description} /></p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" object="the shelf" word={{ en: "proof", id: "bukti" }}>
      <Title id="achievements">{{ en: "Paper trail.", id: "Jejak di atas kertas." }}</Title>
      <ul data-reveal-stagger className="mt-14">
        {ACHIEVEMENTS.map((a) => (
          <li key={a.title.en} className="grid grid-cols-[4.5rem_1fr] gap-x-5 gap-y-3 border-t border-line py-7 sm:grid-cols-[4ch_1fr_4.5rem] sm:gap-x-8">
            <span className="hidden text-xs tabular-nums text-lamp sm:block sm:pt-1.5">{a.year}</span>
            <Lightbox images={a.images} title={a.title} className="row-span-2 aspect-[4/3] w-[4.5rem] sm:order-last sm:row-span-1" />
            <div>
              <h3 className="font-display text-2xl leading-tight"><T v={a.title} /></h3>
              <p className="mt-1 text-xs text-muted">
                {a.issuer}
                <span className="block text-lamp sm:hidden">{a.year}</span>
              </p>
              <p className="mt-3 max-w-[60ch] text-sm text-muted"><T v={a.description} /></p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" object="the photo frame" word={{ en: "me", id: "saya" }} side="right">
      <Title id="about">{{ en: "The person behind the desk.", id: "Orang di balik meja ini." }}</Title>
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
            <div key={a.t.en}>
              <dt className="text-xs text-muted"><T v={a.t} /></dt>
              <dd className={`mt-1.5 ${i === 0 ? "font-display text-2xl leading-snug" : "text-sm"}`}><T v={a.p} /></dd>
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
    <footer id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative z-10 flex min-h-dvh flex-col justify-between px-5 md:px-10 pt-40 pb-10">
      {/* Scrim behind the headline and email, which sit over the monitor at this stop. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[75%] bg-gradient-to-b from-bg/90 via-bg/70 via-50% to-transparent" />
      <div className="relative">
        <h2 id="contact-title" data-reveal className="over-scene font-display italic text-[clamp(3.5rem,13vw,13rem)] leading-[0.85] tracking-[-0.045em]">
          <T v={{ en: "Let's talk", id: "Mari ngobrol" }} />
          <span className="text-lamp">.</span>
        </h2>
        {email && (
          <a
            data-reveal
            href={email.href}
            className="over-scene mt-10 inline-block break-all font-display text-[clamp(1.5rem,3.5vw,2.75rem)] underline decoration-lamp decoration-1 underline-offset-8 transition-colors hover:text-lamp"
          >
            <span translate="no">{email.text}</span>
          </a>
        )}
      </div>
      <div className="relative mt-24 flex flex-col gap-6 border-t border-line pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {CONTACT.filter((c) => !c.href.startsWith("mailto:")).map((c) => (
            <li key={c.label}>
              <a href={c.href} {...ext(c.href)} className="inline-flex min-h-11 items-center hover:text-lamp">
                {c.label}
                <span className="sr-only"><T v={{ en: " (opens in new tab)", id: " (buka di tab baru)" }} /></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-muted">© {new Date().getFullYear()} <span translate="no">Johannes Mario Rafael Sibarani</span>, Medan</p>
      </div>
    </footer>
  );
}
