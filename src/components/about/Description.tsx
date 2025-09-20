"use client";
import TextAnimation from "@/components/animations/TextAnimation";
import gsap from "gsap";
import React, { useEffect } from "react";

const Description = ({ description }: studioPage) => {
  useEffect(() => {
    gsap.to("#aboutpage-wrapper", {
      opacity: 1,
      delay: 0.5,
      duration: 0.4,
      ease: "none",
    });
    gsap.set("nav", {
      opacity: 1,
    });
  }, []);
  return (
    <div className="pt-[8rem]  md:pt-[10em] max-w-[73em] w-full">
      {description && (
        <div className="mb-[3em] flex flex-col gap-[3em]">
          {Array.isArray(description) &&
            description.length > 0 &&
            description.map((item: string, index: number) => {
              return (
                <TextAnimation key={index} delay={0.8} animateOnScroll={false}>
                  <h3 className="font-avant-garde tracking-[-0.03em] leading-[1] text-black text-[2.95em] sm:text-[3em] font-medium">
                    {item}
                  </h3>
                </TextAnimation>
              );
            })}
        </div>
      )}
    </div>
  );
};

export default Description;
