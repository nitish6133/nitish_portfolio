import { motion } from "framer-motion";
import { Briefcase, Code2, Zap, Heart } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeading from "../components/SectionHeading";
import { personalInfo } from "../data/portfolio";
import { fadeUp, scaleIn, staggerContainer } from "../utils/animations";

const highlights = [
  {
    icon: Code2,
    label: "2+ Years",
    desc: "Frontend development experience",
    color: "from-cyan-500/20 to-blue-500/20",
    border: "border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: Briefcase,
    label: "3+ Projects",
    desc: "Shipped to production",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: Zap,
    label: "40% Faster",
    desc: "Performance improvements",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Heart,
    label: "Passionate",
    desc: "About animations & UX",
    color: "from-rose-500/20 to-pink-500/20",
    border: "border-rose-500/20",
    iconColor: "text-rose-400",
  },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-[#080808]">
      <SectionHeading
        label="About Me"
        title="Building experiences, not just websites"
        subtitle="I believe great software is as much about feel as function."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Image / Visual */}
        <motion.div variants={scaleIn} className="relative">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[#111] to-[#0d0d0d] border border-white/5">
            <img
              src="https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Developer at work"
              className="w-full h-full object-cover opacity-60"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
            {/* Code snippet overlay */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-6 left-6 right-6 bg-[#0d0d0d]/90 backdrop-blur-sm border border-white/10 rounded-xl p-4 font-mono text-xs"
            >
              <div className="flex gap-1.5 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
              </div>
              <p className="text-cyan-400">const <span className="text-white">nitish</span> = {"{"}</p>
              <p className="pl-4 text-white/60">passion: <span className="text-emerald-400">"code"</span>,</p>
              <p className="pl-4 text-white/60">focus: <span className="text-emerald-400">"frontend"</span>,</p>
              <p className="pl-4 text-white/60">goal: <span className="text-emerald-400">"impact"</span></p>
              <p className="text-cyan-400">{"}"}</p>
            </motion.div>
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-4 -right-4 bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg shadow-cyan-500/20"
          >
            Open to Work
          </motion.div>
        </motion.div>

        {/* Text Content */}
        <div>
          <motion.p variants={fadeUp} className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
            {personalInfo.summary}
          </motion.p>

          <motion.p variants={fadeUp} className="text-white/50 text-base leading-relaxed mb-10">
            I specialize in React ecosystem — from crafting pixel-perfect UIs to building complex state management solutions. I love working with animations and bringing designs to life with smooth interactions.
          </motion.p>

          {/* Highlight Cards */}
          <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-3">
            {highlights.map(({ icon: Icon, label, desc, color, border, iconColor }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                whileHover={{ scale: 1.03, y: -2 }}
                className={`p-4 rounded-xl bg-gradient-to-br ${color} border ${border} backdrop-blur-sm`}
              >
                <div className={`mb-2 ${iconColor}`}>
                  <Icon size={20} />
                </div>
                <p className="text-white font-bold text-lg leading-none mb-1">{label}</p>
                <p className="text-white/50 text-xs">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
