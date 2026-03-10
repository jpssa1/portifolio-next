"use client";

import { useState, useRef, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Mail, Send, CheckCircle, MapPin, MessageCircle } from "lucide-react";

const socials = [
  {
    icon: Github,
    label: "GitHub",
    handle: "@jpssa1",
    href: "https://github.com/jpssa1",
    color: "#ffffff",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "in/João Pedro Sousa de Andrade",
    href: "https://www.linkedin.com/in/joao-pedro-sousa-de-andrade-848363241/",
    color: "#0A66C2",
  },
  {
    icon: Mail,
    label: "E-mail",
    handle: "jpssa1@hotmail.com",
    href: "mailto:jpssa1@hotmail.com",
    color: "#00f5ff",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    handle: "(98) 99179-1100",
    href: "https://wa.me/5598991791100",
    color: "#25D366",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulated send delay — replace with your actual API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest">04.</span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Entre em <span className="gradient-text">Contato</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Vamos construir algo
                <span className="gradient-text"> incrível</span> juntos
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Estou disponível para projetos freelance, posições full-time e
                colaborações open source. Se você tem uma ideia interessante ou
                uma oportunidade, adoraria conversar.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={14} className="text-cyan-400" />
              <span>Brasil 🇧🇷 — disponível remotamente</span>
            </div>

            {/* Social cards */}
            <div className="flex flex-col gap-3">
              {socials.map(({ icon: Icon, label, handle, href, color }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * i + 0.4 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5 hover:border-cyan-500/20 transition-all group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-mono">{label}</p>
                    <p className="text-sm text-gray-300 group-hover:text-cyan-400 transition-colors font-mono">
                      {handle}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-5 p-12 glass rounded-2xl border border-green-500/20 text-center"
              >
                <CheckCircle size={48} className="text-green-400 animate-pulse-glow" />
                <h3 className="text-xl font-bold text-white">Mensagem enviada!</h3>
                <p className="text-gray-400 text-sm">
                  Obrigado pelo contato. Responderei em breve.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-xs text-gray-500 hover:text-cyan-400 transition-colors font-mono underline underline-offset-4"
                >
                  Enviar outra mensagem
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 p-8 glass rounded-2xl border border-white/5"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-gray-500 tracking-widest uppercase">
                      Nome
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Seu nome"
                      className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-gray-500 tracking-widest uppercase">
                      E-mail
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="seu@email.com"
                      className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-gray-500 tracking-widest uppercase">
                    Assunto
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sobre o que deseja conversar?"
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 outline-none focus:border-cyan-500/50 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-gray-500 tracking-widest uppercase">
                    Mensagem
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Sua mensagem..."
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 outline-none focus:border-cyan-500/50 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-cyber flex items-center justify-center gap-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Enviar Mensagem
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="mt-24 pt-8 border-t border-white/5 text-center"
      >
        <p className="text-xs text-gray-600 font-mono">
          &lt; feito com ❤️ por{" "}
          <span className="text-cyan-400">jpssa</span> • {new Date().getFullYear()} /&gt;
        </p>
      </motion.footer>
    </section>
  );
}
