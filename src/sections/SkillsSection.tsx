import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { LayoutGrid as Layout, Server, Wrench, Bot } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeading from "../components/SectionHeading";
import { skills } from "../data/portfolio";
import { fadeUp, staggerContainer } from "../utils/animations";

const categoryIcons: Record<string, React.ElementType> = {
  Frontend: Layout,
  Backend: Server,
  Tools: Wrench,
  "AI Tools": Bot,
};

const categoryColors: Record<string, { bar: string; glow: string; badge: string }> = {
  Frontend: { bar: "from-cyan-500 to-blue-600", glow: "shadow-cyan-500/20", badge: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" },
  Backend: { bar: "from-emerald-500 to-teal-600", glow: "shadow-emerald-500/20", badge: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
  Tools: { bar: "from-amber-500 to-orange-600", glow: "shadow-amber-500/20", badge: "bg-amber-500/10 border-amber-500/20 text-amber-400" },
  "AI Tools": { bar: "from-rose-500 to-pink-600", glow: "shadow-rose-500/20", badge: "bg-rose-500/10 border-rose-500/20 text-rose-400" },
};

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-white/80 text-sm font-medium">{name}</span>
        <span className="text-white/40 text-xs">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="bg-[#060606]">
      <SectionHeading
        label="Skills"
        title="Technologies I work with"
        subtitle="A curated set of tools and technologies I use to build modern web applications."
      />

      <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6">
        {skills.map(({ category, items }) => {
          const Icon = categoryIcons[category];
          const colors = categoryColors[category];
          return (
            <motion.div
              key={category}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-sm hover:border-white/10 transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${colors.badge}`}>
                  <Icon size={18} />
                </div>
                <h3 className="text-white font-semibold text-lg">{category}</h3>
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full border ${colors.badge}`}>
                  {items.length} skills
                </span>
              </div>

              <div>
                {items.map(({ name, level }) => (
                  <SkillBar key={name} name={name} level={level} color={colors.bar} />
                ))}
              </div>

              {/* Floating badges */}
              <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-white/5">
                {items.map(({ name }) => (
                  <span
                    key={name}
                    className={`text-xs px-2.5 py-1 rounded-lg border ${colors.badge} font-medium`}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
