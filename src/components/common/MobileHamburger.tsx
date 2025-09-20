"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

interface MenuItem {
  title: string;
  slug: string;
}

interface NavLinksProps {
  items: MenuItem[];
  showNav: boolean;
  setShowNav: any;
}
const MobileHamburger: React.FC<NavLinksProps> = ({
  items,
  showNav,
  setShowNav,
}) => {
  useEffect(() => {
    if (showNav) {
      document.body.classList.add("show-nav");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("show-nav");
      document.body.style.overflow = "auto";
    }
  }, [showNav]);

  const navToggleHandler = () => {
    if (showNav) {
      setShowNav(false);
    } else {
      setShowNav(true);
    }
  };

  const pathname = usePathname(); // current route

  useEffect(() => {
    // if (showNav) {
    const scrollY = window.scrollY;
    if (scrollY > 100) {
      gsap.to("nav", {
        backgroundColor: showNav ? "transparent" : "#D6E1EFCC",
        backdropFilter: showNav ? "blur(0px)" : "5px",
        duration: 0.6,
        ease: "none",
      });
    }
  }, [showNav]);
  const normalizeRoute = (route: string) => {
    // Remove leading slash and handle empty string for home
    const cleaned = route.startsWith("/") ? route.slice(1) : route;
    // Return "/" for empty strings (home route)
    return cleaned === "" ? "/" : cleaned;
  };
  return (
    <>
      <div className="hamburger-nav opacity-0 translate-y-[40px] sm:w-auto w-full absolute right-0 top-[0.7em] menu-stagger-in !block md:hidden">
        {/* HAMBURGER BACKGROUND */}
        <div className="w-[3.5em] h-[3.5em] hamburger-nav__bg pointer-events-none absolute top-0 right-0 rounded-[2em] bg-[#d6e1ef]"></div>
        {/* NAVIGATION LINKS */}
        <div className="hamburger-nav__group">
          <ul className="hamburger-nav__ul">
            {items.map((link, index) => {
              const normalizedPathname = normalizeRoute(pathname);
              const normalizedSlug = normalizeRoute(link.slug);

              // Check if current route matches the link
              const isActive = normalizedPathname === normalizedSlug;
              return (
                <div key={index} className="hamburger-nav__li">
                  <Link
                    href={`/${link.slug}`}
                    onClick={() => navToggleHandler()}
                    style={{ willChange: "transform, opacity" }}
                    className="hamburger-nav__a w-inline-block w--current"
                  >
                    <p className="hamburger-nav__p">{link.title}</p>
                    <div
                      style={{ transform: isActive ? "scale(1)" : "scale(0)" }}
                      className="hamburger-nav__dot bg-black rounded-full w-[0.5em] h-[0.5em]"
                    />
                  </Link>
                </div>
              );
            })}
          </ul>
        </div>

        {/* HAMBURGER ICON */}
        <div
          onClick={() => navToggleHandler()}
          className="absolute hamburger-nav__toggle pointer-events-auto cursor-pointer flex justify-center items-center top-0 right-0 w-[3.5em] h-[3.5em] rounded-full"
        >
          <div className="absolute h-[0.125em] hamburger-nav__toggle-bar w-[40%] bg-black"></div>
          <div className="absolute h-[0.125em] hamburger-nav__toggle-bar w-[40%] bg-black"></div>
        </div>
      </div>
    </>
  );
};

export default MobileHamburger;
