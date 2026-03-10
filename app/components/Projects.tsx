"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
  featured?: boolean;
  status: "Produção" | "Em desenvolvimento" | "Open Source";
};

const projects: Project[] = [
  {
    title: "jpssa.dev",
    description:
      "Portfólio pessoal construído com Next.js 15, Tailwind CSS e Framer Motion. Design futurista com animações suaves, modo escuro e performance otimizada.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    github: "https://github.com/jpssa/portfolio",
    live: "https://jpssa.dev",
    featured: true,
    status: "Produção",
  },
  {
    title: "SaaS Dashboard",
    description:
      "Painel de analytics em tempo real com gráficos interativos, filtros avançados e exportação de dados. Integrado com múltiplas fontes de dados via API REST.",
    tags: ["React", "Node.js", "PostgreSQL", "Chart.js"],
    github: "https://github.com/jpssa/saas-dashboard",
    live: "https://dashboard.example.com",
    featured: true,
    status: "Produção",
  },
  {
    title: "CLI Dev Toolkit",
    description:
      "Ferramenta de linha de comando para automatizar workflows de desenvolvimento. Gera scaffolding, configura ambientes e gerencia deploys de forma simplificada.",
    tags: ["Node.js", "TypeScript", "Shell", "Docker"],
    github: "https://github.com/jpssa/cli-toolkit",
    status: "Open Source",
  },
  {
    title: "Real-time Chat API",
    description:
      "API de chat em tempo real usando WebSockets com suporte a salas, mensagens privadas, histórico persistente e autenticação JWT.",
    tags: ["Node.js", "Socket.io", "Redis", "PostgreSQL"],
    github: "https://github.com/jpssa/chat-api",
    status: "Open Source",
  },
  {
    title: "E-commerce Platform",
    description:
      "Plataforma de e-commerce completa com carrinho, pagamentos via Stripe, gestão de estoque e painel administrativo para lojistas.",
    tags: ["Next.js", "Prisma", "Stripe", "PostgreSQL"],
    github: "https://github.com/jpssa/ecommerce",
    live: "https://shop.example.com",
    status: "Em desenvolvimento",
  },
  {
    title: "Open UI Components",
    description:
      "Biblioteca de componentes React acessíveis e customizáveis. Inclui 30+ componentes com suporte a temas, TypeScript e Storybook.",
    tags: ["React", "TypeScript", "Storybook", "Radix UI"],
    github: "https://github.com/jpssa/ui-components",
    status: "Open Source",
  },
];

const statusColor: Record<string, string> = {
  "Produção": "text-green-400 border-green-500/30 bg-green-500/10",
  "Em desenvolvimento": "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
  "Open Source": "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className={`relative group flex flex-col p-6 glass rounded-xl border transition-all duration-300 ${
        project.featured
          ? "border-cyan-500/25 hover:border-cyan-500/50 md:col-span-2"
          : "border-white/5 hover:border-cyan-500/20"
      }`}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(600px at 50% 0%, rgba(0,245,255,0.04), transparent)" }}
      />

      <div className="relative z-10 flex flex-col h-full gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              {project.featured && (
                <span className="px-2 py-0.5 rounded-full text-xs font-mono border border-purple-500/30 bg-purple-500/10 text-purple-400">
                  ★ Destaque
                </span>
              )}
              <span className={`px-2 py-0.5 rounded-full text-xs font-mono border ${statusColor[project.status]}`}>
                {project.status}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-cyan-400 transition-colors"
                aria-label="Live"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed flex-1">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-gray-400 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-r from-purple-500/3 to-transparent pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest">03.</span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Meus <span className="gradient-text">Projetos</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-12"
        >
          <a
            href="https://github.com/jpssa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors group font-mono text-sm"
          >
            <Github size={18} />
            <span>Ver mais no GitHub</span>
            <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
