"use client";
// import { motion } from "framer-motion";
// import Link from "next/link";
import TextAnimation from "../animations/TextAnimation";
import ContactLinks from "../common/ContactLinks";
import Container from "../common/Container";
// import { Links } from "../common/Helper";
import { FC, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import Image from "next/image";

const RecentWork: FC<{ data: homePage }> = ({ data }) => {
  const isTransitioningRef = useRef<boolean>(false);
  const router = useRouter();

  const handleProjectClick = (project: any) => {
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
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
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
          gsap.set("#homepage-wrapper", { opacity: 0 });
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
    <Container>
      <div className="pb-[10em]">
        <div className="mb-[1em] flex justify-between items-center">
          <h2 className="tracking-[-0.03em] font-avant-garde text-[2em] md:text-[1.7em] font-medium leading-[1.2]">
            Recent work
          </h2>
          <ContactLinks
            className="!text-black"
            links={[{ title: "Our portfolio", url: "/work" }]}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-[3rem] grid-rows-[auto] ">
          {data?.featuredProjects &&
            data?.featuredProjects.length > 0 &&
            data?.featuredProjects.slice(0, 4).map((project) => (
              <div className="cursor-pointer" key={project?._id}>
                <div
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
                            {project?.tags.map((tag: string, idx: number) => (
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
              </div>
            ))}
        </div>
      </div>
    </Container>
  );
};

export default RecentWork;
