"use client";
// import { useNav } from "@/hooks/UseNav";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Container from "./Container";
import NavLinks from "./Navlinks";
import { gsap } from "gsap";
import MobileHamburger from "./MobileHamburger";
import { useNav } from "../context/NavChangeProvider";
import { usePathname } from "next/navigation";

interface MenuItem {
  title: string;
  slug: string;
}

interface NavbarProps {
  nData: {
    menuItems: MenuItem[];
  };
}

const Navbar: React.FC<NavbarProps> = ({ nData }) => {
  const pathname = usePathname();
  const { getNavDataForRoute, setNavData, navData } = useNav();
  const [showNav, setShowNav] = useState(false);
  useEffect(() => {
    gsap.set("#nav-link-wrapper li", {
      y: 40,
      opacity: 0,
    });
    const tl = gsap.timeline({ delay: 0.2 });

    tl.to(
      "#logo-wrapper",
      {
        y: 0,
        delay: 0.2,
        opacity: 1,
        duration: 1.3,
        ease: "expo.out",
      },
      "same"
    )
      .to(
        "#nav-link-wrapper li",
        {
          y: 0,
          delay: 0.2,
          opacity: 1,
          duration: 1.3,
          stagger: 0.07,
          ease: "expo.out",
        },
        "same"
      )
      .to(
        ".hamburger-nav",
        {
          y: 0,
          delay: 0.2,
          opacity: 1,
          duration: 1.3,
          stagger: 0.07,
          ease: "expo.out",
        },
        "same"
      );
  }, []);

  useEffect(() => {
    const currentNavData = getNavDataForRoute(pathname);
    setNavData(currentNavData);
  }, [pathname]);
  return (
    <>
      <header className="fixed z-30 w-full mt-[1.5em] transition-all duration-300">
        <Container>
          <nav
            style={{
              willChange: "width, padding, background",
              backdropFilter: "blur(5px)",
            }}
            className="max-w-full opacity-0 w-full mx-auto rounded-full"
          >
            <div className="flex justify-between items-center h-[5em] relative md:h-[3.5em]">
              {/* Logo */}
              <div
                id="logo-wrapper"
                className="translate-y-[40px] opacity-0 min-h-full flex justify-center items-center w-full md:max-w-[20ch]"
              >
                <Link
                  href="/"
                  style={{ willChange: "transform, opacity" }}
                  className="font-medium flex max-w-full h-[3.5em] relative w-full min-h-full leading-[1.1]"
                >
                  <div
                    id="wider-nav-logo"
                    style={{ willChange: "transform, opacity" }}
                    className="absolute origin-left top-0 flex items-center left-0 w-full h-full"
                  >
                    <span
                      style={{ color: navData?.default.navLink }}
                      id="wider-nav-logo-wrapper"
                      className="tracking-[-0.02em] flex md:max-w-[20ch] text-[1.5em] md:text-[1em] font-medium font-avant-garde leading-[1.1]"
                    >
                      Shaping brands <br /> that own their space
                    </span>
                  </div>

                  <div
                    id="close-nav-logo"
                    style={{ willChange: "transform, opacity" }}
                    className="absolute origin-left opacity-0 top-0 flex justify-center items-center left-0 w-[7em] h-full"
                  >
                    <svg
                      id="close-nav-logo-wrapper"
                      xmlns="http://www.w3.org/2000/svg"
                      width="100%"
                      height="100%"
                      viewBox="0 0 154 46"
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                      aria-hidden="true"
                      role="img"
                    >
                      <g clipPath="url(#clip0_940_259)">
                        <path
                          id="close-nav-logo-path"
                          d="M15.0587 0H20.4798V26.7038C20.4798 33.4668 16.2634 37.4947 10.2399 37.4947C5.22034 37.4947 1.00391 34.2624 0 29.4388H5.57171C6.42503 31.6766 7.9309 32.5717 10.2901 32.5717C13.352 32.5717 15.0587 30.2345 15.0587 26.853V0Z"
                          fill={navData?.expended.logo}
                        ></path>
                        <path
                          id="close-nav-logo-path"
                          d="M27.1056 25.2622C28.3103 29.8371 31.9746 32.771 36.2412 32.771C39.5039 32.771 42.5658 31.0803 44.1721 28.1464H49.3924C47.234 33.8153 42.0137 37.4952 36.0404 37.4952C28.2099 37.4952 21.8853 30.6328 21.8853 23.273C21.8853 14.5707 28.5111 8.50391 35.8898 8.50391C44.0717 8.50391 50.2959 14.7696 50.2959 22.6763C50.2959 23.5217 50.2959 24.3173 50.1454 25.2622H27.1056ZM45.0756 21.2839C44.674 16.6095 40.5078 13.228 36.0404 13.228C31.573 13.228 27.5072 16.5598 27.1056 21.2839H45.0756Z"
                          fill={navData?.expended.logo}
                        ></path>
                        <path
                          id="close-nav-logo-path"
                          d="M98.283 9.24936L87.9929 36.8004H85.0815L79.0581 18.2501H78.9577L72.9342 36.8004H70.0731L61.4636 13.9735H57.8253V36.8004H52.605V13.9735H48.8403V9.24936H52.605V0H57.8253V9.24936H65.2543L71.4283 27.1532H71.5287L77.3012 9.24936H80.7145L86.487 27.1532H86.5874L92.7113 9.24936H98.283Z"
                          fill={navData?.expended.logo}
                        ></path>
                        <path
                          id="close-nav-logo-path"
                          d="M120.622 36.8009V32.5244H120.521C118.564 35.8064 115.05 37.4971 111.085 37.4971C102.953 37.4971 96.3271 31.4303 96.3271 23.4739C96.3271 14.6721 102.702 8.50586 110.884 8.50586C114.95 8.50586 118.363 9.99769 120.521 13.1305H120.622V9.25178H125.842V36.8009H120.622ZM120.722 23.0761C120.722 17.7055 116.807 13.23 111.034 13.23C105.814 13.23 101.547 17.6558 101.547 23.0761C101.547 28.4964 105.814 32.773 111.034 32.773C116.255 32.773 120.722 28.2975 120.722 23.0761Z"
                          fill={navData?.expended.logo}
                        ></path>
                        <path
                          id="close-nav-logo-path"
                          d="M133.219 46.0008L137.285 36.2541L126.191 9.25195H131.813L139.995 30.6349L148.378 9.25195H154L138.64 46.0008H133.219Z"
                          fill={navData?.expended.logo}
                        ></path>
                      </g>
                      <defs>
                        <clipPath id="clip0_940_259">
                          <rect width="154" height="46" fill="white"></rect>
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </Link>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex gap-[1.25em]">
                <NavLinks
                  items={nData.menuItems || []}
                  id="nav-link-wrapper"
                  linkColor={navData?.default.navLink}
                  className="flex items-center gap-[1.5em] capitalize"
                />
              </div>

              <div className="md:hidden block">
                <MobileHamburger
                  showNav={showNav}
                  setShowNav={setShowNav}
                  items={nData.menuItems}
                />
              </div>
            </div>
          </nav>
        </Container>
      </header>
    </>
  );
};

export default Navbar;
