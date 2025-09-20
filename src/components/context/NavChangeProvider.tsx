"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin only on client
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
const ThemeContext = createContext<any>(undefined);
const navbarData = {
  homePage: {
    route: "/",
    default: {
      navbarBg: "transparent",
      navLink: "#D6E1EF",
      logo: "#D6E1EF",
    },
    expended: {
      navbarBg: "#d6e1efcc",
      navLink: "#000",
      logo: "#000",
    },
    bottom: {
      navbarBg: "transparent",
      navLink: "#fff",
      logo: "#fff",
    },
  },

  workPage: {
    route: "/work",
    default: {
      navbarBg: "transparent",
      navLink: "#000",
      logo: "#000",
    },
    expended: {
      navbarBg: "#1f2032cc",
      navLink: "#fff",
      logo: "#fff",
    },
    bottom: {
      navbarBg: "transparent",
      navLink: "#fff",
      logo: "#fff",
    },
  },

  workDetailPage: {
    route: "/work/:slug",
    default: {
      navbarBg: "transparent",
      navLink: "#fff",
      logo: "#fff",
    },
    expended: {
      navbarBg: "#1f2032cc",
      navLink: "#fff",
      logo: "#fff",
    },
    bottom: {
      navbarBg: "transparent",
      navLink: "#fff",
      logo: "#fff",
    },
  },

  aboutPage: {
    route: "/about",
    default: {
      navbarBg: "transparent",
      navLink: "#000",
      logo: "#000",
    },
    expended: {
      navbarBg: "#1f2032cc",
      navLink: "#fff",
      logo: "#fff",
    },
    bottom: {
      navbarBg: "transparent",
      navLink: "#fff",
      logo: "#fff",
    },
  },

  contactPage: {
    route: "/contact",
    default: {
      navbarBg: "transparent",
      navLink: "#D6E1EF",
      logo: "#D6E1EF",
    },
    expended: {
      navbarBg: "#d6e1efcc",
      navLink: "#000",
      logo: "#000",
    },
    bottom: {
      navbarBg: "transparent",
      navLink: "#fff",
      logo: "#fff",
    },
  },

  privacyPage: {
    route: "/privacy-disclaimer",
    default: {
      navbarBg: "transparent",
      navLink: "#D6E1EF",
      logo: "#D6E1EF",
    },
    expended: {
      navbarBg: "#d6e1efcc",
      navLink: "#000",
      logo: "#000",
    },
    bottom: {
      navbarBg: "transparent",
      navLink: "#fff",
      logo: "#fff",
    },
  },
};

type NavConfig = {
  route: string;
  default: {
    navbarBg: string;
    navLink: string;
    logo: string;
  };
  expended: {
    navbarBg: string;
    navLink: string;
    logo: string;
  };
  bottom: {
    navbarBg: string;
    navLink: string;
    logo: string;
  };
};
export const NavProvider = ({ children }: any) => {
  const tlRef = useRef<gsap.core.Timeline>(null);
  const [isNavBottom, setIsNavBottom] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [navData, setNavData] = useState<NavConfig | null>(null); // Initialize as null

  // const [isNavopen, setIsNavopen] = useState(false);
  const pathname = usePathname();
  // Function to get navbar data based on current route
  const getNavDataForRoute = (path: string) => {
    // Exact matches
    if (path === "/") return navbarData.homePage;
    if (path === "/work") return navbarData.workPage;
    if (path === "/about") return navbarData.aboutPage;
    if (path === "/contact") return navbarData.contactPage;
    if (path === "/privacy-disclaimer") return navbarData.privacyPage;

    // Pattern matches
    if (path.startsWith("/work/") && path !== "/work") {
      return navbarData.workDetailPage;
    }

    // Default fallback
    return navbarData.homePage;
  };

  // Update navData when pathname changes
  useEffect(() => {
    const currentNavData = getNavDataForRoute(pathname);
    setNavData(currentNavData);
  }, [pathname]);

  // ✅ Scroll animation
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 100) {
        setIsExpanded(true);
      } else {
        setIsExpanded(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isExpanded) {
      navbarFinalState();
    } else {
      navInitialState();
    }
  }, [isExpanded, pathname]);

  const navInitialState = () => {
    gsap.to("nav", {
      backgroundColor: navData?.default.navbarBg,
      backdropFilter: "blur(0px)",
      duration: 0.5,
      ease: "expo.out",
    });

    gsap.to("nav", {
      maxWidth: "100%",
      paddingLeft: 0,
      paddingRight: 0,
      duration: 1,
      ease: "expo.out",
    });

    gsap.to("#nav-link-wrapper li", {
      color: navData?.default.navLink,
      duration: 1,
      ease: "expo.out",
    });

    gsap.to("#wider-nav-logo-wrapper", {
      color: navData?.default.logo,
      duration: 0.01,
      ease: "expo.out",
    });

    gsap.to("#wider-nav-logo", { opacity: 1, scale: 1 });

    gsap.to("#close-nav-logo", { opacity: 0, scale: 1 });
  };
  const navbarFinalState = () => {
    gsap.to("nav", {
      backgroundColor: navData?.expended.navbarBg,
      backdropFilter: "blur(5px)",
      duration: 0.5,
      ease: "expo.out",
    });
    //  if(window.innerWidth > 767)
    gsap.to("nav", {
      maxWidth: window.innerWidth > 768 ? "50rem" : "81.5%",
      paddingRight: window.innerWidth > 768 ? "1.5em" : "1em",
      paddingLeft: "1.5em",
      duration: 1,
      ease: "expo.out",
    });
    gsap.to("#nav-link-wrapper li", {
      color: navData?.expended.navLink,
      duration: 1,
      ease: "expo.out",
    });
    gsap.to("#wider-nav-logo", { opacity: 0, scale: 0.86 });
    gsap.to("#close-nav-logo", {
      opacity: 1,
      scale: window.innerWidth > 767 ? 0.86 : 1,
    });
  };
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const bottomThreshold = docHeight - windowHeight - 50;
      // console.log(docHeight);

      console.log(scrollY > docHeight - 100);
      if (scrollY > bottomThreshold) {
        setIsNavBottom(true);
      } else {
        setIsNavBottom(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navBottomState = () => {
    gsap.to("nav", {
      backgroundColor: navData?.bottom.navbarBg,
      backdropFilter: "blur(0px)",
      duration: 0.5,
      ease: "expo.out",
    });

    gsap.to("nav", {
      maxWidth: "100%",
      paddingLeft: 0,
      paddingRight: 0,
      duration: 1,
      ease: "expo.out",
    });
    gsap.to("#nav-link-wrapper li", {
      color: navData?.bottom.navLink,
      duration: 1,
      ease: "expo.out",
    });

    gsap.to("#wider-nav-logo-wrapper", {
      color: navData?.bottom.logo,
      duration: 0.01,
      ease: "expo.out",
    });
    gsap.to("#wider-nav-logo", { opacity: 1, scale: 1 });
    gsap.to("#close-nav-logo", { opacity: 0, scale: 1 });
  };
  useEffect(() => {
    if (isNavBottom) {
      navBottomState();
    } else {
      if (window.scrollY > 100) {
        navbarFinalState();
      } else {
        navInitialState();
      }
    }
  }, [isNavBottom]);
  return (
    <ThemeContext.Provider
      value={{
        navbarData,
        navData,
        setNavData,
        navInitialState,
        getNavDataForRoute,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useNav = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within NavProvider");
  return context;
};
