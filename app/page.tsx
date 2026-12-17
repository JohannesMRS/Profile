import { NAV } from "@/lib/data";

// Stage 2 scaffold: real sections, navbar and motion arrive in stage 3.
export default function Home() {
  return (
    <main className="min-h-dvh grid place-content-center gap-6 px-6">
      <h1 className="font-display italic text-[clamp(3rem,11vw,10rem)] leading-[0.9] tracking-[-0.03em]">
        The <span className="text-lamp">Workshop</span>
      </h1>
      <p className="text-muted text-xs uppercase tracking-[0.12em]">{NAV.map((n) => n.label).join(" · ")}</p>
    </main>
  );
}
