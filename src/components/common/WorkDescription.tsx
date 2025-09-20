"use client";
import React, { useEffect, useRef, useState } from "react";
import { UpArrowIcon } from "./Icons";
import TextAnimation from "../animations/TextAnimation";
import gsap from "gsap";
import ImagesGrid from "./ImagesGrid";
import Link from "next/link";
import ContactLinks from "./ContactLinks";

const WorkDescription = ({ data }: WorkDescriptionProps) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (contentRef.current) {
      if (open) {
        gsap.to(contentRef.current, {
          height: "auto",
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        });
      } else {
        gsap.to(contentRef.current, {
          height: 0,
          opacity: 0,
          y: -20,
          duration: 0.4,
          ease: "power3.inOut",
        });
      }
    }
  }, [open]);

  return (
    <>
      <div className="grid mt-[3em] pb-[1em] lg:pb-0 gap-x-[1rem] gap-y-[5rem] grid-cols-4 font-avant-gard">
        {/* 1st Column - Description */}
        <div className="work-detail-desc">
          <div>
            <TextAnimation>
              <p className="max-w-[22em] text-[2em] md:text-[1.75em] font-medium leading-[1.2]">
                {data?.description}
              </p>
            </TextAnimation>
            <div>
              <div className="py-[1.5em] text-[1.1em] md:text-[1.25em]">
                <button
                  onClick={() => setOpen(!open)}
                  className="flex items-center justify-start gap-1 font-medium leading-[1.2] tracking-[-0.02em] text-black cursor-pointer"
                >
                  <div
                    className={`w-[1em] transform transition-transform duration-300 ${
                      open ? "-rotate-90" : "rotate-90"
                    }`}
                  >
                    <UpArrowIcon />
                  </div>
                  <span className="text-[1.5em] md:text-[.875em] leading-[1.1]">
                    {open ? "Show less" : "Tell me more"}
                  </span>
                </button>
              </div>
              <div
                ref={contentRef}
                style={{ overflow: "hidden", height: 0, opacity: 0 }}
                className="max-w-[30em] text-[2em] md:text-[1.25em] font-medium leading-[1.3]"
              >
                <TextAnimation>
                  <p>{data?.tellMoreDescription}</p>
                </TextAnimation>
              </div>
            </div>
          </div>
        </div>

        {data?.services && (
          <div className="work-detail-service">
            <h6 className="tracking-[-.02em] font-bold text-[1.7em] md:text-[1.0625em] capitalize">
              {data?.services?.title ?? ""}
            </h6>
            <div>
              {Array.isArray(data?.services?.items) &&
                data?.services?.items?.length > 0 &&
                data?.services?.items?.map((service, idx) => (
                  <p key={idx} className="work_description_btn">
                    {service}
                  </p>
                ))}
            </div>
          </div>
        )}

        {data?.credits && (
          <div className="work-detail-credit">
            {/* Credits */}
            <div className="flex flex-col gap-2">
              <h6 className="tracking-[-.02em] font-bold text-[1.7em] md:text-[1.0625em] capitalize">
                {data?.credits?.title ?? ""}
              </h6>
              <div>
                {Array.isArray(data?.credits?.items) &&
                  data?.credits?.items?.length > 0 &&
                  data?.credits?.items?.map((credit, idx) => (
                    <p key={idx} className="capitalize">
                      <Link
                        href={credit.url}
                        className="work_description_btn link_underline"
                        target="_blank"
                      >
                        {credit.text}
                      </Link>
                    </p>
                  ))}
              </div>
            </div>

            {/* Recognition */}
            {data.recoginition && data.recoginition.length > 0 && (
              <div className="flex flex-col gap-2 pb-[1em] mt-[2em]">
                <h6 className="tracking-[-.02em] font-bold text-[1.7em] md:text-[1.0625em] ">
                  Recognition
                </h6>
                <div>
                  {data.recoginition.map((credit, idx) => (
                    <Link
                      key={idx}
                      href={credit.url}
                      className="work_description_btn link_underline"
                      target="_blank"
                    >
                      {credit.text}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Images Grid */}
      <ImagesGrid images={data.images} />
      <div className="pb-[10em]">
        <ContactLinks
          //@ts-ignore
          links={[{ title: "Back to portfolio", url: "/work" }]}
          backword={true}
          className="!text-black pt-[2em] whitespace-nowrap"
          rotateArrow={true}
        />
      </div>
    </>
  );
};

export default WorkDescription;
