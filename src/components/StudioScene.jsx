import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export const StudioScene = () => {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const containerRef = useRef(null);
  const studioRef = useRef(null);
  const darkRef = useRef(dark);

  useEffect(() => {
    darkRef.current = dark;
    studioRef.current?.setDark(dark);
  }, [dark]);

  useEffect(() => {
    let cancelled = false;
    const root = document.documentElement;

    // Screen text is painted into textures, so the fonts must be ready first.
    Promise.all([
      import("@/lib/studio"),
      Promise.allSettled([
        document.fonts.load('800 70px "Anybody Variable"'),
        document.fonts.load('700 70px "Hanken Grotesk Variable"'),
      ]),
    ])
      .then(([{ createStudio }]) => {
        if (cancelled) return;
        studioRef.current = createStudio(containerRef.current, { dark: darkRef.current });
      })
      .catch((error) => {
        console.error("3D studio unavailable, showing project images instead", error);
        if (!cancelled) root.classList.add("no-3d");
      });

    return () => {
      cancelled = true;
      root.classList.remove("no-3d");
      studioRef.current?.dispose();
      studioRef.current = null;
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className="studio" />;
};
