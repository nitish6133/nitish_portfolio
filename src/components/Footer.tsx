import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, ArrowUp } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
            <Code2 size={14} className="text-white" />
          </div>
          <span className="text-white font-bold text-sm tracking-tight">{personalInfo.name}</span>
        </div>

        <p className="text-white/30 text-xs text-center">
          © {new Date().getFullYear()} {personalInfo.name}. Crafted with passion & caffeine.
        </p>

        <div className="flex items-center gap-4">
          {[
            { Icon: Github, href: personalInfo.github, label: "GitHub" },
            { Icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
            { Icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <Icon size={14} />
            </motion.a>
          ))}

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400"
          >
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
