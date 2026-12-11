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
      className="fixed inset-0 -z-10 overflow-hidden bg-[#09090b]"
      aria-hidden="true"
    >
      {/* Replace /images/bg-menu.svg with any .jpg, .png, or .webp architectural backdrop */}
      <motion.div
        animate={{
          scale: isSectionActive ? 1.03 : 1,
          filter: isSectionActive
            ? "blur(5px) brightness(0.45) contrast(1.08)"
            : "blur(0px) brightness(0.92) contrast(1.05)",
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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

      {/* Left-weighted concrete vignette for stark typography readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/95 via-[#09090b]/65 to-[#09090b]/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/70 via-transparent to-[#09090b]/90" />

      {/* Subtle architectural frame lines */}
      <div className="pointer-events-none fixed inset-4 sm:inset-6 border border-zinc-800/45" />
    </div>
  );
}
