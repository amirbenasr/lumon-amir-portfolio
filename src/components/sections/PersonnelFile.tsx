"use client";

import { motion } from "framer-motion";

const SKILLS = [
  { name: "JavaScript / TypeScript", level: 90 },
  { name: "React / Next.js", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "Python", level: 75 },
  { name: "CSS / Tailwind", level: 85 },
  { name: "Three.js / WebGL", level: 60 },
];

function WaffleBar({ name, level, index }: { name: string; level: number; index: number }) {
  const totalWaffles = 10;
  const filledWaffles = Math.round((level / 100) * totalWaffles);

  return (
    <motion.div
      className="mb-4"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-xs tracking-wider text-[#5A4A3A]">
          {name}
        </span>
        <span className="font-mono text-[10px] text-[#8A7A6A]">{level}%</span>
      </div>
      {/* Waffle party progress bar */}
      <div className="flex gap-1">
        {Array.from({ length: totalWaffles }).map((_, i) => (
          <motion.div
            key={i}
            className={`w-full h-3 rounded-sm ${
              i < filledWaffles
                ? "bg-lumon-accent"
                : "bg-[#D4C9A8]/30"
            }`}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
            viewport={{ once: true }}
            title={i < filledWaffles ? "Waffle earned" : "Waffle pending"}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function PersonnelFile() {
  return (
    <section
      id="personnel"
      className="py-20 md:py-32 px-6"
      style={{
        background:
          "linear-gradient(180deg, #F5F5F0 0%, #EDE8D8 30%, #E8E0CC 70%, #F5F5F0 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-[10px] tracking-[6px] text-[#8A7A6A] uppercase mb-3">
            Human Resources — Lumon Industries
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-[#3A2A1A] tracking-wide">
            Personnel File
          </h2>
          <div className="w-16 h-[1px] bg-lumon-accent mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Employee photo placeholder */}
            <div className="w-32 h-32 bg-[#D4C9A8]/40 border border-[#C4B998] mb-6 flex items-center justify-center">
              <span className="font-mono text-[10px] tracking-[3px] text-[#8A7A6A]">
                PHOTO
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                  Employee Name
                </p>
                <p className="text-lg font-light text-[#3A2A1A] tracking-wide">
                  Amir Ben Asr
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                  Department
                </p>
                <p className="text-sm text-[#5A4A3A] leading-relaxed">
                  Macrodata Refinement
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                  Summary
                </p>
                <p className="text-sm text-[#5A4A3A] leading-relaxed">
                  A software engineer who builds things for the web. Focused on
                  creating clean, performant, and thoughtful digital experiences.
                  When not refining macrodata, can be found exploring new
                  technologies and pushing pixels into place.
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                  Employee Status
                </p>
                <p className="text-sm text-lumon-green font-mono tracking-wider">
                  ACTIVE — SEVERED
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Skills (Waffle Party Progress) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-6">
              Competency Assessment — Waffle Party Progress
            </p>

            {SKILLS.map((skill, i) => (
              <WaffleBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                index={i}
              />
            ))}

            <p className="font-mono text-[9px] text-[#8A7A6A]/60 mt-6 italic">
              * Waffle party eligibility is determined by quarterly performance
              review. Progress bars reflect cumulative departmental assessment.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
