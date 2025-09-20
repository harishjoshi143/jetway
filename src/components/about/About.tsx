"use client";
import { number } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

type InfoBlock = {
  title?: string;
  items?: {
    text?: string;
    url?: string;
  }[];
};

type studioPage = {
  infoBlocks: InfoBlock[];
};

const About = ({ data }: { data: studioPage }) => {
  const linesRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    linesRef.current.forEach((line) => {
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });
  }, []);

  if (!Array.isArray(data?.infoBlocks)) {
    return null;
  }

  // 🟢 Merge infoBlocks[4] + infoBlocks[5]
  const mergedInfoBlocks = data.infoBlocks
    .map((block, idx) => {
      if (idx === 4) {
        return {
          title: block?.title || "Services",
          items: [
            ...(data.infoBlocks?.[4]?.items || []),
            ...(data.infoBlocks?.[5]?.items || []),
          ],
        };
      }
      if (idx === 5) {
        return null; 
      }
      return block;
    })
    .filter(Boolean) as InfoBlock[];
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto auto-cols-fr gap-x-[2em] gap-y-[10em] mt-[8rem] pb-[10em]">
      {mergedInfoBlocks.map((item, index) => {
        const isSpecial =
          item?.title?.toLowerCase() === "clients" ||
          item?.title?.toLowerCase() === "projects";

        return (
          <div
            key={index}
            className={isSpecial ? "" : "row-span-1 md:col-span-2"}
          >
            <div
              className="horizontal_line w-full h-[2px] bg-black"
              ref={(el) => {
                if (el) {
                  linesRef.current[index] = el;
                }
              }}
            ></div>
            <h3 className="font-avant-garde font-bold text-[1.3rem] md:text-[1.4375em] leading-[1.3]">
              {item?.title ?? ""}
            </h3>

            {/* Items */}
            <div
              className={`${
                item?.title?.toLowerCase() === "services"
                  ? "grid grid-cols-2 gap-x-8 gap-y-2 mt-[1em]"
                  : "flex flex-col items-start gap-[0.4rem] mt-[1em]"
              } leading-[1.1]`}
            >
              {item?.items?.map((link: any, idx: number) =>
                link?.text ? (
                  <a
                    key={idx}
                    href={link?.url || "#"}
                    className="font-medium text-[1.3rem] md:text-[1.75em] link_underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link?.text}
                  </a>
                ) : (
                  <span
                    key={idx}
                    className="font-medium text-[1.3rem] md:text-[1.75em]"
                  >
                    {link?.text ?? ""}
                  </span>
                )
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default About;
