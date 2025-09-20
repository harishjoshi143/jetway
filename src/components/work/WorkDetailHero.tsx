// components/WorkDetailHero.tsx
"use client";
import { motion } from "framer-motion";
import TextAnimation from "../animations/TextAnimation";
import Container from "../common/Container";
import WorkDescription from "../common/WorkDescription";
import { useEffect } from "react";
import gsap from "gsap";
import { useRouter } from "next/navigation";
type Props = {
  slug: string;
  heading: string;
  data: Project;
};

export default function WorkDetailHero({ slug, heading, data }: Props) {
  const router = useRouter();

  useEffect(() => {
    const overlay = document.getElementById("transition-overlay");
    console.log(overlay);
    if (overlay) {
      setTimeout(() => {
        overlay.remove();
      }, 500);
    }
    setTimeout(() => {
      gsap.set("nav", {
        opacity: 1,
      });
    }, 100);

    gsap.to("#workdetailpage-content-wrapper", {
      opacity: 1,
      delay: 0.1,
      duration: 0.2,
      ease: "none",
    });
  }, []);

  return (
    <>
      <div className="relative z-10">
        {data?.featuredmedia && (
          <div className="hero-media-container">
            {data?.featuredmedia.type == "image" && (
              <img
                src={data.featuredmedia.media}
                className="fixed top-0 left-0 w-full h-screen object-cover hero-media"
                alt={data?.title}
                data-media-type="image"
                data-work-slug={slug}
              />
            )}
            {data?.featuredmedia.type == "video" && (
              <video
                src={data?.featuredmedia.media}
                playsInline
                controls={false}
                loop
                autoPlay
                muted
                className="fixed top-0 left-0 w-full h-screen object-cover hero-media"
                data-media-type="video"
                data-work-slug={slug}
              />
            )}
          </div>
        )}
        <Container>
          <div
            className="max-w-[64em] opacity-0"
            id="workdetailpage-content-wrapper"
          >
            <div className="relative z-[1] pb-[3em] flex min-h-[100svh] justify-start items-end text-[#f3f3f3]">
              <TextAnimation delay={0.1} animateOnScroll={false}>
                <h1 className="font-avant-garde w-full tracking-[-0.03em] leading-[1] font-medium text-[4.625em]">
                  {heading}
                </h1>
              </TextAnimation>
            </div>
          </div>
        </Container>
      </div>
      <div className="relative z-20 bg-light-blue">
        <Container>
          <div className="pt-[3em] pb-[1em]">
            <div className="flex flex-col gap-[1em]">
              <h2 className="font-medium font-avant-garde text-[2.0625em] leading-[1] trackind-[-0.02em]">
                {data?.title ?? ""}
              </h2>
              <div className="flex gap-2">
                {Array.isArray(data?.tags) && data?.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {data?.tags?.map((tag, idx) => (
                      <p key={idx} className="card_button_style rounded-[5em]">
                        {tag}
                      </p>
                    ))}
                    <span className="card_button_style">
                      {data?.year ?? ""}
                    </span>
                  </div>
                )}
              </div>
            </div>
            {data && (
              <WorkDescription
                //@ts-ignore
                data={{
                  ...data,
                  images: data?.images?.map((img) => ({
                    ...img,
                    type:
                      img.type === "video" || img.type === "image"
                        ? img.type
                        : "image",
                  })),
                }}
              />
            )}
          </div>
        </Container>
      </div>
    </>
  );
}
