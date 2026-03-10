"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = {
  "Mobile": [
    { name: "Flutter", level: 93 },
    { name: "Dart", level: 91 },
    { name: "Firebase", level: 85 },
    { name: "Riverpod / Bloc", level: 82 },
  ],
  "Web": [
    { name: "Next.js", level: 72 },
    { name: "TypeScript", level: 78 },
    { name: "Tailwind CSS", level: 75 },
    { name: "React", level: 70 },
  ],
  "Back-End & Tools": [
    { name: "Node.js / Express", level: 80 },
    { name: "PostgreSQL / Supabase", level: 78 },
    { name: "Git / GitHub", level: 90 },
    { name: "Docker", level: 65 },
  ],
};

const techIcons = [
  { name: "Flutter", color: "#54C5F8", symbol: "◈" },
  { name: "Dart", color: "#0175C2", symbol: "D" },
  { name: "Firebase", color: "#FFCA28", symbol: "🔥" },
  { name: "Next.js", color: "#ffffff", symbol: "▲" },
  { name: "TypeScript", color: "#3178C6", symbol: "TS" },
  { name: "Tailwind", color: "#38BDF8", symbol: "⚡" },
  { name: "Node.js", color: "#68A063", symbol: "⬡" },
  { name: "Supabase", color: "#3ECF8E", symbol: "⚡" },
  { name: "PostgreSQL", color: "#336791", symbol: "🐘" },
  { name: "Docker", color: "#2496ED", symbol: "🐳" },
  { name: "Git", color: "#F05032", symbol: "⌥" },
  { name: "Figma", color: "#F24E1E", symbol: "◉" },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-300 font-mono">{name}</span>
        <span className="text-cyan-400 font-mono text-xs">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ delay, duration: 1, ease: "easeOut" }}
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, #00f5ff, #9d4edd)`,
            boxShadow: `0 0 8px rgba(0, 245, 255, 0.4)`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest">02.</span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
        </motion.div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-10 mb-20">
          {Object.entries(skills).map(([category, items], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIndex * 0.15, duration: 0.5 }}
              className="p-6 glass rounded-xl border border-white/5"
            >
              <h3 className="font-mono text-sm text-purple-400 tracking-widest uppercase mb-6">
                {"// "}{category}
              </h3>
              <div className="flex flex-col gap-5">
                {items.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={catIndex * 0.15 + i * 0.1 + 0.3}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech icons orbit grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-center text-xs font-mono text-gray-600 tracking-widest uppercase mb-8">
            {"// tecnologias que utilizo"}
          </p>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {techIcons.map(({ name, color, symbol }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.05 * i + 0.7 }}
                whileHover={{ scale: 1.1, y: -4 }}
                className="flex flex-col items-center gap-2 p-4 glass rounded-xl border border-white/5 hover:border-cyan-500/20 transition-all duration-300 cursor-default group"
              >
                <span
                  className="text-2xl font-mono font-bold transition-all"
                  style={{ color, textShadow: `0 0 12px ${color}40` }}
                >
                  {symbol}
                </span>
                <span className="text-xs text-gray-600 group-hover:text-gray-400 transition-colors font-mono">
                  {name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
