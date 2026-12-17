import Nav from "@/components/Nav";
import MotionProvider from "@/components/MotionProvider";
import { About, Achievements, Contact, Hero, Organization, Projects, Skills, Stack } from "@/components/sections";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-lamp focus:p-3 focus:text-bg">
        Skip to content
      </a>
      <Nav />
      {/* Stage 4: fixed 3D canvas mounts here, behind <main>. */}
      <main id="main" className="relative z-10">
        <Hero />
        <Skills />
        <Stack />
        <Projects />
        <Organization />
        <Achievements />
        <About />
      </main>
      <Contact />
      <div aria-hidden="true" className="grain" />
      <MotionProvider />
    </>
  );
}
