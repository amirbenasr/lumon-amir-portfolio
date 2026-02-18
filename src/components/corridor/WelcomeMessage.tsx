"use client";

import { motion } from "framer-motion";

export default function WelcomeMessage() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-lumon-white relative overflow-hidden">
      {/* Fluorescent ambient */}
      <div className="absolute inset-0 flicker opacity-50">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-b from-white/20 to-transparent" />
      </div>

      <motion.div
        className="text-center px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.div
          className="w-12 h-[1px] bg-lumon-green mx-auto mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
        />

        <motion.p
          className="font-mono text-sm tracking-[8px] text-lumon-gray uppercase mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Lumon Industries
        </motion.p>

        <motion.h2
          className="text-2xl md:text-3xl font-light text-lumon-dark tracking-wide leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          viewport={{ once: true }}
        >
          Welcome.
          <br />
          <span className="text-lumon-green-dim">
            Your work is mysterious and important.
          </span>
        </motion.h2>

        <motion.div
          className="w-12 h-[1px] bg-lumon-green mx-auto mt-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          viewport={{ once: true }}
        />
      </motion.div>
    </div>
  );
}
