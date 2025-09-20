// components/WorkCard.tsx
"use client";
import Image from "next/image";
import { FC, useEffect, useRef } from "react";
import TextAnimation from "./animations/TextAnimation";
import Container from "./common/Container";
import gsap from "gsap";
import { useNav } from "./context/NavChangeProvider";
import { usePathname, useRouter } from "next/navigation";

const WorkCard: FC<WorkCardProps> = ({ projectsData }) => {
  const pathname = usePathname();
  const isTransitioningRef = useRef<boolean>(false);
  const router = useRouter();
  const { getNavDataForRoute, setNavData } = useNav();
  const transitionElementRef = useRef<HTMLDivElement | null>(null);

  if (Array.isArray(projectsData) && projectsData.length === 0) {
    return null;
  }

  useEffect(() => {
    const currentNavData = getNavDataForRoute(pathname);
    setNavData(currentNavData);
  }, [pathname]);

  useEffect(() => {
    gsap.to("#work-list-wrapper", {
      opacity: 1,
      delay: 0.7,
      duration: 1.5,
      ease: "none",
    });
    gsap.set("nav", {
      opacity: 1,
    });
    // Cleanup any existing transition on mount
    // IMPORTANT: Clean up on unmount
    return () => {
      // Kill all GSAP animations for this component
      gsap.killTweensOf("#work-list-wrapper");
      gsap.killTweensOf("nav");

      // Force remove any transition overlays
      const overlays = document.querySelectorAll("#transition-overlay");
      overlays.forEach((overlay) => overlay.remove());
    };
  }, []);

  const handleProjectClick = (project: any) => {
    // Check and clean existing transitions FIRST
    const existingOverlay = document.getElementById("transition-overlay");
    if (existingOverlay) {
      gsap.killTweensOf(existingOverlay.querySelector("div"));
      existingOverlay.remove();
    }

    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    isTransitioningRef.current = true;
    const slug = project?.slug;
    const id = `#media_view_transition_${project?.slug}`;
    const originalElement = document.querySelector(id) as HTMLElement;

    if (!originalElement) return;

    // Get the exact position and dimensions of the original element
    const rect = originalElement.getBoundingClientRect();
    const computedStyle = window.getComputedStyle(originalElement);

    // Create a container for the transition
    const transitionContainer = document.createElement("div");
    transitionContainer.id = "transition-overlay";
    transitionContainer.style.position = "fixed";
    transitionContainer.style.top = "0";
    transitionContainer.style.left = "0";
    transitionContainer.style.width = "100vw";
    transitionContainer.style.height = "100vh";
    transitionContainer.style.zIndex = "9999";
    transitionContainer.style.pointerEvents = "none";

    // Create the clone element
    const clonedElement = document.createElement("div");
    clonedElement.style.position = "fixed";
    clonedElement.style.top = `${rect.top}px`;
    clonedElement.style.left = `${rect.left}px`;
    clonedElement.style.width = `${rect.width}px`;
    clonedElement.style.height = `${rect.height}px`;
    clonedElement.style.zIndex = "10000";
    clonedElement.style.overflow = "hidden";

    // Clone the media content
    if (project.featuredmedia.type === "image") {
      const img = document.createElement("img");
      img.src = project.featuredmedia.media;
      img.alt = project.title || "";
      img.style.width = "100%";
      img.style.height = "100vh";
      img.style.objectFit = "cover";
      clonedElement.appendChild(img);
    } else if (project.featuredmedia.type === "video") {
      const video = document.createElement("video");
      video.src = project.featuredmedia.media;
      video.autoplay = false;
      video.muted = false;
      video.loop = false;
      video.playsInline = true;
      video.style.width = "100%";
      video.style.height = "100vh";
      video.style.objectFit = "cover";
      clonedElement.appendChild(video);
    }

    // Add the clone to the container
    transitionContainer.appendChild(clonedElement);
    document.body.appendChild(transitionContainer);

    // Hide the navigation
    gsap.set("nav", {
      opacity: 0,
    });
    gsap.to(clonedElement, {
      top: 0,
      left: 0,
      width: "100%",
      height: "100vh",
      duration: 0.7,
      ease: "expo.out",

      onStart: () => {
        setTimeout(() => {
          gsap.set("#work-list-wrapper", { opacity: 0 });
        }, 50);

        // Navigate at 60% of animation (around 400-500ms)
        setTimeout(() => {
          window.location.href = `/work/${slug}`;
        }, 350); // Sweet spot - page loads while animation continues
        // }, 100);
      },
      onComplete: () => {
        isTransitioningRef.current = false;
        const overlay = document.getElementById("transition-overlay");
        if (overlay) {
          setTimeout(() => {
            overlay.remove(); // Remove immediately, no setTimeout
          }, 800);
        }
      },
    });
  };

  return (
    <>
      <div id="work-list-wrapper" className="opacity-0">
        <Container>
          <div className="portfolio5_list pt-[6em] pb-[10em]">
            {projectsData &&
              projectsData.map((project) => (
                <div
                  className="cursor-pointer"
                  key={project?._id}
                  onClick={() => {
                    if (!isTransitioningRef.current) {
                      handleProjectClick(project);
                    }
                  }}
                >
                  <div>
                    <div className="mb-[0.5rem] aspect-square w-full h-full">
                      {project?.featuredmedia && (
                        <div id="media-wrapper" className="h-full w-full">
                          <div className="relative h-full w-full">
                            {project.featuredmedia.type == "image" && (
                              <Image
                                src={project?.featuredmedia.media}
                                alt={project?.title}
                                height={482}
                                width={482}
                                priority
                                id={`media_view_transition_${project?.slug}`}
                                className="h-full object-cover w-full"
                              />
                            )}
                            {project.featuredmedia.type == "video" && (
                              <video
                                src={project?.featuredmedia.media}
                                playsInline
                                controls={false}
                                loop
                                id={`media_view_transition_${project?.slug}`}
                                autoPlay
                                muted
                                className="h-full object-cover w-full"
                              />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between items-center w-full">
                      <TextAnimation animateOnScroll={true}>
                        <h3 className="font-avant-garde tracking-[-0.03em] font-medium text-[2em] md:text-[1.3em] lg:text-[1.7em] leading-[1.2] capitalize">
                          {project?.title ?? ""}
                        </h3>
                      </TextAnimation>
                      {Array.isArray(project?.tags) &&
                        project.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project?.tags.map((tag, idx) => (
                              <p
                                key={idx}
                                className="card_button_style rounded-[5em]  text-[1.4em] md:text-[.8em]"
                              >
                                {tag}
                              </p>
                            ))}
                            <span className="card_button_style text-[1.6em] md:text-[.8em]">
                              {project?.year}
                            </span>
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </Container>
      </div>
    </>
  );
};

export default WorkCard;
