"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    lenis?: any;
  }
}

export default function ScrollToTop() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  // Use useLayoutEffect to run before paint
  useLayoutEffect(() => {
    // Only run on route change, not on initial mount
    if (pathname !== prevPathnameRef.current) {
      // Immediate DOM scroll reset (before Lenis initializes)
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      // Reset scroll-related styles
      document.documentElement.style.scrollBehavior = "auto";

      prevPathnameRef.current = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    // Handle Lenis scroll reset after it's initialized
    const resetLenisScroll = () => {
      if (window.lenis) {
        // Stop any ongoing scroll
        window.lenis.stop();

        // Reset Lenis scroll position
        window.lenis.scrollTo(0, {
          immediate: true,
          force: true,
          lock: true,
          onComplete: () => {
            // Re-enable scrolling after reset
            window.lenis.start();
          },
        });
      }
    };

    // Small delay to ensure Lenis is initialized
    const timer = setTimeout(() => {
      resetLenisScroll();
    }, 0);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
