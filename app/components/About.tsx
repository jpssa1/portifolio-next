"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Cpu, Globe } from "lucide-react";

const stats = [
  { label: "Anos de experiência", value: "3+" },
  { label: "Projetos entregues", value: "20+" },
  { label: "Tecnologias", value: "15+" },
  { label: "Commits em 2024", value: "500+" },
];

const highlights = [
  {
    icon: Cpu,
    title: "Flutter & Mobile",
    description: "Especialista em Flutter — construo apps nativos para iOS e Android com UX fluida, performance e código bem estruturado.",
  },
  {
    icon: Globe,
    title: "Web com Next.js",
    description: "Expandindo pro universo web com Next.js, construindo interfaces modernas, rápidas e com ótimo SEO.",
  },
  {
    icon: Rocket,
    title: "Full-Stack na Prática",
    description: "Do banco de dados à interface mobile ou web, entrego o produto completo — sem depender de outra pessoa para fechar o ciclo.",
  },
  {
    icon: Code2,
    title: "Código Limpo",
    description: "Escrevo código legível, testável e de fácil manutenção seguindo boas práticas de arquitetura, SOLID e Clean Code.",
  },
];

function AnimatedStat({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center text-center p-6 glass glow-border-cyan rounded-lg"
    >
      <span className="text-4xl font-black gradient-text font-mono">{value}</span>
      <span className="text-xs text-gray-500 tracking-widest uppercase mt-2">{label}</span>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-500/3 to-transparent pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest">01.</span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Sobre <span className="gradient-text">mim</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col gap-5 text-gray-400 leading-relaxed"
          >
            <p>
              Sou desenvolvedor <span className="text-cyan-400 font-medium">Full-Stack com foco em mobile</span>,
              especializado em <span className="text-purple-400 font-medium">Flutter</span> para criar aplicativos
              nativos de alta qualidade para iOS e Android.
            </p>
            <p>
              Após construir dezenas de apps mobile, estou expandindo meu horizonte para o
              desenvolvimento web moderno com{" "}
              <span className="text-purple-400 font-medium">Next.js, TypeScript e Tailwind CSS</span> —
              trazendo a mesma disciplina de arquitetura e cuidado com UX que aplico no mobile.
            </p>
            <p>
              Acredito em entregas completas: do back-end ao app ou à interface web,{" "}
              <span className="text-cyan-400 font-medium">sem depender de ninguém para fechar o ciclo</span>.
            </p>

            <div className="flex gap-4 mt-2">
              <a href="#projects" className="btn-cyber text-xs py-3">
                Ver projetos
              </a>
              <a
                href="/cv.pdf"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="font-mono text-gray-500 mr-1">{"//"}</span> Download CV
              </a>
            </div>
          </motion.div>

          {/* Avatar / decoration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Rotating ring */}
              <div
                className="absolute inset-0 rounded-full border border-cyan-500/20 animate-rotate-slow"
                style={{ margin: "-20px" }}
              />
              <div
                className="absolute inset-0 rounded-full border border-dashed border-purple-500/15"
                style={{ margin: "-40px", animation: "rotate-slow 30s linear infinite reverse" }}
              />

              {/* Avatar box */}
              <div className="w-56 h-56 rounded-2xl glass glow-border-cyan flex items-center justify-center relative overflow-hidden">
                {/* Grid overlay */}
                <div className="absolute inset-0 grid-bg opacity-30" />

                <span className="text-7xl font-black gradient-text font-mono relative z-10">JP</span>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400/60" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-400/60" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-400/60" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-400/60" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, i) => (
            <AnimatedStat key={stat.label} value={stat.value} label={stat.label} delay={0.1 * i} />
          ))}
        </div>

        {/* Highlights grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {highlights.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.4, duration: 0.5 }}
              className="flex gap-4 p-5 glass rounded-xl border border-white/5 hover:border-cyan-500/20 transition-all duration-300 group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                <Icon size={20} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
