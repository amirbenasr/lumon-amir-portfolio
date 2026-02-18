"use client";

import { motion } from "framer-motion";

export default function AboveGround() {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center bg-lumon-dark relative overflow-hidden">
      {/* Subtle grain texture */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="text-center z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-light tracking-wide text-lumon-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          Amir Ben Nasr
        </motion.h1>

        <motion.p
          className="font-mono text-sm tracking-[6px] text-lumon-gray uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
        >
          Senior Full-Stack Developer
        </motion.p>
      </motion.div>

      {/* Scroll prompt */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.5 }}
      >
        <p className="font-mono text-[10px] tracking-[4px] text-lumon-gray/40 uppercase">
          Scroll to begin
        </p>
        <motion.div
          className="w-[1px] h-8 bg-lumon-gray/20"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Elevator doors hint at very bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-2 flex">
        <div className="w-1/2 h-full bg-[#1A1A1A] border-t border-r border-[#2A2A2A]" />
        <div className="w-1/2 h-full bg-[#1A1A1A] border-t border-l border-[#2A2A2A]" />
      </div>
    </section>
  );
}
