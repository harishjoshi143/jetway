"use client";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import Container from "../common/Container";
import { HeaderIcon, RotateHeaderIcon } from "../common/Icons";
import { useNav } from "../context/NavChangeProvider";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const { getNavDataForRoute, setNavData, navData } = useNav();
  const desktopLogoRef = useRef<SVGSVGElement>(null);
  const mobileIconRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const currentNavData = getNavDataForRoute(pathname);
    setNavData(currentNavData);
  }, [pathname]);
  useEffect(() => {
    const paths = document.querySelectorAll("#animated-logo path");

    gsap.set("nav", {
      opacity: 1,
    });
    gsap.set(paths, {
      y: 100,
      opacity: 0,
      scale: 0.86,
    });

    gsap.set("#animated-logo-mobile path", {
      x: 100,
      opacity: 0,
      scale: 0.86,
    });
    gsap.set("#homepage-wrapper", {
      opacity: 1,
      delay: 0.2,
      duration: 4,
      ease: "none",
    });
    gsap.to(paths, {
      scale: 1,
      y: 0,
      opacity: 1,
      stagger: 0.06,
      delay: 0.2,
      duration: 1.3,
      ease: "power2.out",
    });

    if (mobileIconRef.current) {
      gsap.to("#animated-logo-mobile path", {
        scale: 1,
        x: 0,
        opacity: 1,
        stagger: 0.06,
        delay: 0.2,
        duration: 1.3,
        ease: "power2.out",
      });
    }
  }, []);

  return (
    <div className="bg-black z-[20] relative flex justify-start items-end min-h-[100svh] max-h-[60rem]">
      <Container className="w-full">
        {/* Desktop logo */}
        <div className="pb-[2em] hidden md:flex">
          <HeaderIcon ref={desktopLogoRef as any} />
        </div>

        {/* Mobile icon */}
        <div
          ref={mobileIconRef}
          className="pb-[2em] pt-[10em] max-w-[15em] h-auto ml-auto mr-0 block md:hidden"
        >
          <RotateHeaderIcon />
        </div>
      </Container>
    </div>
  );
};

export default Header;
