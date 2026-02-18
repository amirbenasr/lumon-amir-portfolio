"use client";

import { motion } from "framer-motion";

export default function ExitElevator() {
  const handleReturn = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="bg-lumon-dark py-20 md:py-32 px-6 relative overflow-hidden">
      {/* Fluorescent ambient at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lumon-fluorescent/20 to-transparent" />

      <div className="max-w-2xl mx-auto text-center">
        {/* Elevator doors (decorative) */}
        <motion.div
          className="relative w-48 h-64 mx-auto mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {/* Left door */}
          <div className="absolute top-0 left-0 w-1/2 h-full elevator-door border-r border-[#333]">
            <div className="absolute right-2 top-1/2 -translate-y-1/2 w-0.5 h-12 bg-[#3A3A3A] rounded-full" />
          </div>
          {/* Right door */}
          <div className="absolute top-0 right-0 w-1/2 h-full elevator-door border-l border-[#333]">
            <div className="absolute left-2 top-1/2 -translate-y-1/2 w-0.5 h-12 bg-[#3A3A3A] rounded-full" />
          </div>
          {/* Frame */}
          <div className="absolute inset-0 border-2 border-[#2A2A2A]" />

          {/* Floor indicator */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1A1A1A] border border-[#333] px-4 py-1.5 rounded-sm">
            <span className="font-mono text-sm tracking-[4px] text-lumon-accent">
              B4
            </span>
          </div>
        </motion.div>

        <motion.p
          className="font-mono text-xs tracking-[6px] text-lumon-gray/40 uppercase mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          End of Work Session
        </motion.p>

        <motion.button
          onClick={handleReturn}
          className="px-8 py-3 border border-lumon-gray/30 font-mono text-xs tracking-[4px] text-lumon-gray/60 uppercase hover:border-lumon-accent hover:text-lumon-accent transition-all duration-500 group"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Return to Surface
          <span className="inline-block ml-2 group-hover:translate-y-[-2px] transition-transform">
            &uarr;
          </span>
        </motion.button>

        <motion.p
          className="font-mono text-[9px] text-lumon-gray/20 mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          viewport={{ once: true }}
        >
          &copy; Lumon Industries. All rights reserved. Kier preserve you.
        </motion.p>
      </div>
    </section>
  );
}
