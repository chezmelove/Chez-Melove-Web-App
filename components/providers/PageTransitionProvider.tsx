
"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

type TransitionContextType = {
  isTransitioning: boolean;
};

const TransitionContext = createContext<TransitionContextType>({
  isTransitioning: false,
});

export const useTransitionState = () => useContext(TransitionContext);

/**
 * Route curtain only. The application shell (especially fixed navigation)
 * deliberately stays outside transformed/opacity-animated ancestors.
 */
export default function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousPath = useRef(pathname);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (previousPath.current === pathname) return;

    previousPath.current = pathname;

    const overlay = overlayRef.current;

    if (
      !overlay ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsTransitioning(false);
      return;
    }

    setIsTransitioning(true);

    const timeline = gsap.timeline({
      onComplete: () => setIsTransitioning(false),
    });

    timeline
      .set(overlay, {
        pointerEvents: "none",
        transformOrigin: "bottom center",
      })
      .to(overlay, {
        scaleY: 1,
        duration: 0.18,
        ease: "power2.in",
      })
      .to(overlay, {
        scaleY: 0,
        duration: 0.42,
        ease: "power4.inOut",
        transformOrigin: "top center",
      });

    return () => {
      timeline.kill();
    };
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ isTransitioning }}>
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[30] bg-neutral-950"
        style={{
          transform: "scaleY(0)",
          transformOrigin: "bottom center",
        }}
      />
      {children}
    </TransitionContext.Provider>
  );
}
