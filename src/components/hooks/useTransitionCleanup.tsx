// hooks/useTransitionCleanup.tsx
"use client";
import { useEffect } from "react";
import gsap from "gsap";

export const useTransitionCleanup = (options?: {
  fadeOut?: boolean;
  delay?: number;
}) => {
  useEffect(() => {
    const { fadeOut = true, delay = 300 } = options || {};

    // Check if there's a transition container from the previous page
    const existingOverlay = document.getElementById("transition-overlay");
    const transitionContainer = (window as any).__transitionContainer;
    const transitionClone = (window as any).__transitionClone;

    if (existingOverlay || transitionContainer) {
      const container = existingOverlay || transitionContainer;
      const clone = transitionClone || container?.firstChild;

      if (fadeOut && clone) {
        // Fade out the transition overlay smoothly
        gsap.to(clone, {
          opacity: 0,
          duration: 0.5,
          delay: delay / 1000, // Convert to seconds for GSAP
          ease: "power2.out",
          onComplete: () => {
            container?.remove();
            // Clean up the global references
            delete (window as any).__transitionContainer;
            delete (window as any).__transitionClone;
          },
        });
      } else {
        // Remove immediately after a short delay
        setTimeout(() => {
          container?.remove();
          delete (window as any).__transitionContainer;
          delete (window as any).__transitionClone;
        }, delay);
      }
    }

    // Also restore the navigation if it was hidden
    gsap.to("nav", {
      opacity: 1,
      duration: 0.5,
      delay: delay / 1000,
    });
  }, []);
};

// Usage in your project detail page:
// import { useTransitionCleanup } from "@/hooks/useTransitionCleanup";
//
// const ProjectDetailPage = () => {
//   useTransitionCleanup({ fadeOut: true, delay: 500 });
//
//   return (
//     // Your project detail content
//   );
// };
