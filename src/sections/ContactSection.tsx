import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Github, Linkedin, Mail, CheckCircle2, Loader2 } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeading from "../components/SectionHeading";
import { personalInfo } from "../data/portfolio";
import { fadeUp } from "../utils/animations";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <SectionWrapper id="contact" className="bg-[#060606]">
      <SectionHeading
        label="Contact"
        title="Let's work together"
        subtitle="Have a project in mind or want to say hi? I'm just a message away."
      />

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left side */}
        <div>
          <motion.p variants={fadeUp} className="text-white/50 text-base leading-relaxed mb-8">
            I'm currently open to new opportunities — full-time roles, freelance projects, or even just an interesting chat about frontend engineering.
          </motion.p>

          {/* Contact methods */}
          <motion.div variants={fadeUp} className="space-y-4 mb-8">
            {[
              { Icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { Icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/nitishrout", href: personalInfo.linkedin },
              { Icon: Github, label: "GitHub", value: "github.com/nitishrout", href: personalInfo.github },
            ].map(({ Icon, label, value, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.025] border border-white/5 hover:border-white/10 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-white/40 text-xs">{label}</p>
                  <p className="text-white text-sm font-medium group-hover:text-cyan-400 transition-colors">{value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Availability indicator */}
          <motion.div
            variants={fadeUp}
            className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-3"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <div>
              <p className="text-white text-sm font-medium">Available for work</p>
              <p className="text-white/40 text-xs">Usually responds within 24 hours</p>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div variants={fadeUp}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white/50 text-xs font-medium mb-2 ml-1">Name</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-white placeholder-white/25 text-sm outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all"
              />
            </div>
            <div>
              <label className="block text-white/50 text-xs font-medium mb-2 ml-1">Email</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-white placeholder-white/25 text-sm outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all"
              />
            </div>
            <div>
              <label className="block text-white/50 text-xs font-medium mb-2 ml-1">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-white placeholder-white/25 text-sm outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all resize-none"
              />
            </div>

            <motion.button
              type="submit"
              disabled={status === "loading" || status === "success"}
              whileHover={status === "idle" ? { scale: 1.02, boxShadow: "0 0 25px rgba(6,182,212,0.25)" } : {}}
              whileTap={status === "idle" ? { scale: 0.97 } : {}}
              className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:cursor-not-allowed bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
            >
              <AnimatePresence mode="wait">
                {status === "loading" && (
                  <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </motion.span>
                )}
                {status === "success" && (
                  <motion.span key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-emerald-300">
                    <CheckCircle2 size={16} />
                    Message sent!
                  </motion.span>
                )}
                {(status === "idle" || status === "error") && (
                  <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <Send size={16} />
                    Send Message
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
