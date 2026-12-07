"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface AtmosphericBackgroundProps {
  isSectionActive: boolean;
}

export function AtmosphericBackground({
  isSectionActive,
}: AtmosphericBackgroundProps) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden bg-[#05080f]"
      aria-hidden="true"
    >
      {/* Replace /images/bg-menu.svg with any .jpg, .png, or .webp cinematic landscape */}
      <motion.div
        animate={{
          scale: isSectionActive ? 1.04 : 1,
          filter: isSectionActive ? "blur(6px) brightness(0.55)" : "blur(0px) brightness(0.9)",
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        <Image
          src="/images/bg-menu.svg"
          alt=""
          fill
          priority
          className="object-cover object-center select-none"
        />
      </motion.div>

      {/* Left-weighted readability gradient for main menu typography */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#05080f]/92 via-[#05080f]/55 to-[#05080f]/35" />

      {/* Top and bottom cinematic vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05080f]/75 via-transparent to-[#05080f]/90" />
    </div>
  );
}
