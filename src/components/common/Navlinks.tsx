"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuItem {
  title: string;
  slug: string;
}

interface NavLinksProps {
  items: MenuItem[];
  linkColor?: string;
  className?: string;
  id: string;
}

const NavLinks: React.FC<NavLinksProps> = ({
  items,
  linkColor,
  className = "",
  id,
}) => {
  const pathname = usePathname(); // current route
  // Normalize both pathname and slug for comparison
  const normalizeRoute = (route: string) => {
    // Remove leading slash and handle empty string for home
    const cleaned = route.startsWith("/") ? route.slice(1) : route;
    // Return "/" for empty strings (home route)
    return cleaned === "" ? "/" : cleaned;
  };

  return (
    <ul id={id} className={className}>
      {items.length > 0 &&
        items.map((link, index) => {
          const normalizedPathname = normalizeRoute(pathname);
          const normalizedSlug = normalizeRoute(link.slug);

          // Check if current route matches the link
          const isActive = normalizedPathname === normalizedSlug;
          return (
            <li
              key={index}
              style={{ color: linkColor }}
              className={`text-[1em] mt-[5px] font-medium`}
            >
              <Link
                href={`/${link.slug}`}
                style={{ willChange: "transform, opacity" }}
                className={`block p-0 link_underline ${isActive ? "active" : ""}`}
              >
                {link.title}
              </Link>
            </li>
          );
        })}
    </ul>
  );
};

export default NavLinks;
