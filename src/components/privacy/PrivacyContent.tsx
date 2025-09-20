"use client";
import React, { useEffect } from "react";
import TextAnimation from "../animations/TextAnimation";
import { PortableText } from "@portabletext/react";
import gsap from "gsap";

const PrivacyContent = ({ data }: any) => {
  useEffect(() => {
    gsap.set("nav", {
      opacity: 1,
    });

    gsap.set("#privacy-content", {
      opacity: 1,
      delay: 0.7,
    });
  }, []);
  return (
    <>
      <div
        id="privacy-content"
        className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto auto-cols-fr gap-x-[4rem] gap-y-[2rem] items-start"
      >
        {/* left side */}
        <div className="flex flex-col lg:mr-[12rem] sticky top-[6rem] w-full">
          <div className="text-[1.5rem]">
            <TextAnimation animateOnScroll={true} delay={0.6}>
              <h3 className="flex gap-1 items-center tracking-[-0.02em] font-avant-garde text-[1rem] md:text-[1.26em] font-medium leading-[1.5] text-light-blue whitespace-nowrap">
                {data?.disclaimerText ?? ""}
              </h3>
            </TextAnimation>
          </div>
        </div>
        {/* right side */}
        <div className="md:max-w-[64em] text-light-blue row-span-1 col-span-2 md:ms-[4rem]">
          <div className="font-avant-garde tracking-[-0.02em]">
            {Array.isArray(data?.sections) &&
              data?.sections.map((section: sectionRichtext, indx: number) => (
                <TextAnimation key={indx} animateOnScroll={true} delay={0.6}>
                  <div className="mb-[1rem] text-[1.26em] font-medium">
                    <strong>{section?.title ?? ""}</strong> <br />
                    <PortableText value={section?.body} />
                  </div>
                </TextAnimation>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyContent;
