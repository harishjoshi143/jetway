"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowIcon } from "./Icons";
import gsap from "gsap";

const ContactLinks: React.FC<ContactLinksProps> = ({
  links = [],
  className,
  rotateArrow,
  backword = false,
}) => {
  useEffect(() => {
    gsap.set(".footer-link-above-line", {
      width: 0,
    });
    gsap.to(".footer-link-above-line", {
      width: "100%",
      ease: "expo.inOut",
      duration: 1.4,
      delay: 0.8,
    });
  }, []);
  return (
    <div className="flex flex-wrap items-center gap-[3em]">
      {links.length > 0 &&
        links.map((link, index) => (
          <Link
            key={index}
            href={`${link.url}`}
            className={`group font-avant-garde flex items-center gap-x-[0.5em] text-[2em] md:text-[1.7em] font-medium leading-[1.2] tracking-[-0.02em] text-light-blue ${className}`}
          >
            <div className="relative w-[1em] h-[1em] overflow-hidden flex items-center justify-center">
              <span
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out ${!backword ? "group-hover:translate-x-full" : "group-hover:-translate-x-full"} ${
                  rotateArrow ? "-rotate-180" : ""
                }`}
              >
                <ArrowIcon />
              </span>

              <span
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out group-hover:translate-x-0 ${!backword ? " -translate-x-full" : "translate-x-full"} ${
                  rotateArrow ? "-rotate-180" : ""
                }`}
              >
                <ArrowIcon />
              </span>
            </div>

            <div className="relative overflow-hidden leading-[1.1] ">
              <span className="block transition-all duration-500 ease-out group-hover:-translate-y-full pt-[.2em] text-[.875em]">
                {link?.title ?? ""}
              </span>

              <span className="block absolute left-0 top-0 translate-y-full transition-all duration-500 ease-out group-hover:translate-y-0 pt-[.2em] text-[.875em]">
                {link?.title ?? ""}
              </span>
            </div>
          </Link>
        ))}
    </div>
  );
};

export default ContactLinks;
