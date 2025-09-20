// components/BarbaProvider.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

let barba: any;
if (typeof window !== "undefined") {
  barba = require("@barba/core").default;
}

interface BarbaProviderProps {
  children: React.ReactNode;
}

export default function BarbaProvider({ children }: BarbaProviderProps) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !barba) return;

    try {
      barba.destroy();
    } catch (e) {}

    barba.init({
      transitions: [
        {
          name: "work-to-detail",
          from: {
            namespace: "works-list",
          },
          to: {
            namespace: "work-detail",
          },
          leave(data: any) {
            return new Promise<void>((resolve) => {
              const { current, trigger } = data;

              const clickedLink = trigger?.closest("a");
              const clickedMedia = clickedLink?.querySelector("img, video");

              if (clickedMedia) {
                const rect = clickedMedia.getBoundingClientRect();

                let clone: HTMLElement;
                if (clickedMedia.tagName === "VIDEO") {
                  clone = document.createElement("video");
                  const videoClone = clone as HTMLVideoElement;
                  const originalVideo = clickedMedia as HTMLVideoElement;
                  videoClone.src = originalVideo.src;
                  videoClone.autoplay = true;
                  videoClone.muted = true;
                  videoClone.loop = true;
                  videoClone.playsInline = true;
                } else {
                  clone = document.createElement("img");
                  const imgClone = clone as HTMLImageElement;
                  const originalImg = clickedMedia as HTMLImageElement;
                  imgClone.src = originalImg.src;
                }

                clone.style.position = "fixed";
                clone.style.top = `${rect.top}px`;
                clone.style.left = `${rect.left}px`;
                clone.style.width = `${rect.width}px`;
                clone.style.height = `${rect.height}px`;
                clone.style.zIndex = "9999";
                clone.style.objectFit = "cover";

                document.body.appendChild(clone);
                (window as any).__transitionClone = clone;
              }

              gsap.to(current.container, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => resolve(),
              });
            });
          },

          enter(data: any) {
            return new Promise<void>((resolve) => {
              const { next } = data;
              const clone = (window as any).__transitionClone;

              gsap.set(next.container, { opacity: 0 });

              setTimeout(() => {
                if (clone) {
                  const targetMedia = next.container.querySelector(
                    ".fixed.top-0.left-0.w-full.h-screen"
                  );

                  if (targetMedia) {
                    gsap.to(clone, {
                      top: 0,
                      left: 0,
                      width: "100vw",
                      height: "100vh",
                      duration: 0.6,
                      ease: "power2.inOut",
                      onComplete: () => {
                        gsap.to(next.container, {
                          opacity: 1,
                          duration: 0.3,
                          onComplete: () => {
                            clone.remove();
                            resolve();
                          },
                        });
                      },
                    });
                  } else {
                    clone?.remove();
                    gsap.to(next.container, {
                      opacity: 1,
                      duration: 0.3,
                      onComplete: () => resolve(),
                    });
                  }
                } else {
                  gsap.to(next.container, {
                    opacity: 1,
                    duration: 0.3,
                    onComplete: () => resolve(),
                  });
                }

                delete (window as any).__transitionClone;
              }, 50);
            });
          },
        },

        {
          name: "detail-to-work",
          from: {
            namespace: "work-detail",
          },
          to: {
            namespace: "works-list",
          },
          leave(data: any) {
            return new Promise<void>((resolve) => {
              const { current } = data;
              const heroMedia = current.container.querySelector(
                ".fixed.top-0.left-0.w-full.h-screen"
              );

              if (heroMedia) {
                let clone: HTMLElement;
                if (heroMedia.tagName === "VIDEO") {
                  clone = heroMedia.cloneNode(true) as HTMLVideoElement;
                } else {
                  clone = heroMedia.cloneNode(true) as HTMLImageElement;
                }

                clone.style.position = "fixed";
                clone.style.top = "0";
                clone.style.left = "0";
                clone.style.width = "100vw";
                clone.style.height = "100vh";
                clone.style.zIndex = "9999";
                clone.style.objectFit = "cover";

                document.body.appendChild(clone);
                (window as any).__transitionClone = clone;
                const pathParts = window.location.pathname.split("/");
                (window as any).__workSlug = pathParts[pathParts.length - 1];
              }

              gsap.to(current.container, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => resolve(),
              });
            });
          },

          enter(data: any) {
            return new Promise<void>((resolve) => {
              const { next } = data;
              const clone = (window as any).__transitionClone;
              const workSlug = (window as any).__workSlug;

              gsap.set(next.container, { opacity: 0 });

              setTimeout(() => {
                if (clone && workSlug) {
                  const targetLink = next.container.querySelector(
                    `a[href="/work/${workSlug}"]`
                  );
                  const targetMedia = targetLink?.querySelector("img, video");

                  if (targetMedia) {
                    const targetRect = targetMedia.getBoundingClientRect();

                    gsap.to(clone, {
                      top: targetRect.top,
                      left: targetRect.left,
                      width: targetRect.width,
                      height: targetRect.height,
                      duration: 0.6,
                      ease: "power2.inOut",
                      onComplete: () => {
                        gsap.to(next.container, {
                          opacity: 1,
                          duration: 0.3,
                          onComplete: () => {
                            clone.remove();
                            resolve();
                          },
                        });
                      },
                    });
                  } else {
                    clone?.remove();
                    gsap.to(next.container, {
                      opacity: 1,
                      duration: 0.3,
                      onComplete: () => resolve(),
                    });
                  }
                } else {
                  gsap.to(next.container, {
                    opacity: 1,
                    duration: 0.3,
                    onComplete: () => resolve(),
                  });
                }

                delete (window as any).__transitionClone;
                delete (window as any).__workSlug;
              }, 50);
            });
          },
        },

        {
          name: "default",
          leave(data: any) {
            return new Promise<void>((resolve) => {
              gsap.to(data.current.container, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => resolve(),
              });
            });
          },
          enter(data: any) {
            return new Promise<void>((resolve) => {
              gsap.fromTo(
                data.next.container,
                { opacity: 0 },
                {
                  opacity: 1,
                  duration: 0.3,
                  onComplete: () => resolve(),
                }
              );
            });
          },
        },
      ],

      prevent: ({ el }: any) => {
        if (el.hostname !== window.location.hostname) return true;
        if (el.getAttribute("href")?.startsWith("#")) return true;
        return false;
      },
    });

    barba.hooks.after(() => {
      window.scrollTo(0, 0);
    });

    return () => {
      try {
        barba.destroy();
      } catch (e) {}
    };
  }, []);

  return (
    <div data-barba="wrapper">
      <div
        data-barba="container"
        data-barba-namespace={
          pathname === "/work"
            ? "works-list"
            : pathname.startsWith("/work/")
              ? "work-detail"
              : "default"
        }
      >
        {children}
      </div>
    </div>
  );
}
