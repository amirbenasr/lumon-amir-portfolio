"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DoorAnimation from "@/components/elevator/DoorAnimation";
import FloorCounter from "@/components/elevator/FloorCounter";
import { stopAudio } from "@/lib/audio";

export default function ExitElevator() {
  const [closing, setClosing] = useState(false);
  const [doorProgress, setDoorProgress] = useState(1); // starts open

  const handleReturn = useCallback(() => {
    if (closing) return;
    setClosing(true);

    // Animate doors closing over 1.5s
    const duration = 1500;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out: doors close with deceleration
      const eased = 1 - Math.pow(1 - progress, 2);
      setDoorProgress(1 - eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Doors fully closed — fade to black then scroll up
        stopAudio();
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          // Reset after scroll
          setTimeout(() => {
            setClosing(false);
            setDoorProgress(1);
          }, 300);
        }, 800);
      }
    };

    requestAnimationFrame(animate);
  }, [closing]);

  return (
    <section className="bg-lumon-dark relative overflow-hidden">
      {/* Full-screen blackout overlay when doors close */}
      <AnimatePresence>
        {closing && doorProgress < 0.05 && (
          <motion.div
            className="fixed inset-0 bg-black z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>

      <div className="py-20 md:py-28">
        {/* Section label */}
        <motion.p
          className="font-mono text-[10px] tracking-[6px] text-lumon-gray/30 uppercase text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          End of Work Session
        </motion.p>

        {/* Centered elevator shaft — matches the main elevator */}
        <motion.div
          className="flex items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative w-[320px] md:w-[400px] h-[60vh] max-h-[500px]">
            {/* Elevator interior */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#2A2A2A] to-[#181818]">
              {/* Fluorescent light bar */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-lumon-fluorescent flicker"
                style={{
                  boxShadow: "0 0 40px 10px rgba(240, 240, 232, 0.08)",
                }}
              />

              {/* Back wall texture */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.05) 60px, rgba(255,255,255,0.05) 61px)",
                  }}
                />
              </div>
            </div>

            {/* Floor counter */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30">
              <FloorCounter progress={1} />
            </div>

            {/* Return button — centered inside elevator */}
            <div className="absolute inset-0 flex items-center justify-center z-30">
              <button
                onClick={handleReturn}
                disabled={closing}
                className="px-8 py-3 border border-lumon-gray/30 font-mono text-xs tracking-[4px] text-lumon-gray/60 uppercase hover:border-lumon-accent hover:text-lumon-accent transition-all duration-500 group disabled:opacity-30 disabled:cursor-not-allowed bg-black/20 backdrop-blur-sm"
              >
                Return to Surface
                <span className="inline-block ml-2 group-hover:translate-y-[-2px] transition-transform">
                  &uarr;
                </span>
              </button>
            </div>

            {/* Doors */}
            <DoorAnimation openProgress={doorProgress} />

            {/* Elevator outer frame */}
            <div className="absolute -inset-2 border border-[#333] pointer-events-none z-10" />
            <div className="absolute -inset-3 border border-[#222] pointer-events-none z-10" />
          </div>
        </motion.div>

        {/* Footer text */}
        <motion.p
          className="font-mono text-[9px] text-lumon-gray/20 mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
        >
          &copy; Lumon Industries. All rights reserved. Kier preserve you.
        </motion.p>
      </div>
    </section>
  );
}
