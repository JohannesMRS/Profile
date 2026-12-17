"use client";

import dynamic from "next/dynamic";

// three.js + R3F are ~200 kB gzipped: load them on the client only, after the
// DOM content has painted. The page is fully readable without them.
const Scene = dynamic(() => import("./Scene"), { ssr: false, loading: () => null });

export default function Stage() {
  return (
    <div aria-hidden="true" className="stage pointer-events-none fixed inset-0 z-0">
      <Scene />
    </div>
  );
}
