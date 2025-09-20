"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, ReactNode } from "react";

interface ClientLayoutProps {
  children: ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 1 }}
        // transition={{ duration: 2 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
