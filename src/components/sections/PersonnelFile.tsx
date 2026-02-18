"use client";

import { motion } from "framer-motion";

const SKILLS = [
  { name: "React / Redux", level: 95 },
  { name: "Node.js / RESTful APIs", level: 90 },
  { name: "Python", level: 85 },
  { name: "PostgreSQL / MySQL", level: 80 },
  { name: "CI/CD / DevOps", level: 80 },
  { name: "Network Security (CCNA)", level: 75 },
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
      className="py-20 md:py-32 px-6 lg:px-12"
      style={{
        background:
          "linear-gradient(180deg, #F5F5F0 0%, #EDE8D8 30%, #E8E0CC 70%, #F5F5F0 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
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

        {/* File card container */}
        <div className="bg-white/60 border border-[#C4B998]/40 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_12px_40px_rgba(0,0,0,0.03)] p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Employee photo placeholder */}
              <div className="w-36 h-36 bg-[#D4C9A8]/40 border border-[#C4B998] mb-8 flex items-center justify-center">
                <span className="font-mono text-[10px] tracking-[3px] text-[#8A7A6A]">
                  PHOTO
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                    Employee Name
                  </p>
                  <p className="text-xl font-light text-[#3A2A1A] tracking-wide">
                    Amir Ben Nasr
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                    Department
                  </p>
                  <p className="text-sm text-[#5A4A3A] leading-relaxed">
                    Macrodata Refinement — Senior Division
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                    Summary
                  </p>
                  <p className="text-sm text-[#5A4A3A] leading-relaxed">
                    Senior Full-Stack Developer with over 5 years of experience
                    specializing in React, Python, and scalable system architecture.
                    Proven track record of delivering high-impact features, reducing
                    technical debt by up to 40%, and mentoring engineering teams.
                    Bridges the gap between technical execution and business goals.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                    Education
                  </p>
                  <p className="text-sm text-[#5A4A3A] leading-relaxed">
                    B.Sc. Computer Science — E.S.P.R.I.T
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                    Clearance
                  </p>
                  <p className="text-sm text-[#5A4A3A] leading-relaxed">
                    CCNA Security Certified — Cisco
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-1">
                    Languages
                  </p>
                  <p className="text-sm text-[#5A4A3A] leading-relaxed">
                    French, English, Arabic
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
              <p className="font-mono text-[10px] tracking-[4px] text-[#8A7A6A] uppercase mb-8">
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

              <p className="font-mono text-[9px] text-[#8A7A6A]/60 mt-8 italic">
                * Waffle party eligibility is determined by quarterly performance
                review. Progress bars reflect cumulative departmental assessment.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
