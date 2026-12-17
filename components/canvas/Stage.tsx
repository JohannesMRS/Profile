"use client";

import { Component, type ReactNode, useEffect, useState } from "react";
import dynamic from "next/dynamic";

// three.js + R3F are ~200 kB gzipped: load them on the client only, after the
// DOM content has painted. The page is fully readable without them.
const Scene = dynamic(() => import("./Scene"), { ssr: false, loading: () => null });

/** True if this browser can create a WebGL context at all. */
function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * The 3D layer is decoration. If it throws (lost context, driver bug, anything),
 * drop it and keep the page instead of taking the whole app down with it.
 */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("3D scene disabled:", error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Stage() {
  const [ok, setOk] = useState(false);
  // Checked after mount: no WebGL means we never even download three.js.
  useEffect(() => setOk(hasWebGL()), []);

  return (
    <div aria-hidden="true" className="stage pointer-events-none fixed inset-0 z-0">
      {ok ? (
        <SceneBoundary>
          <Scene />
        </SceneBoundary>
      ) : null}
    </div>
  );
}
