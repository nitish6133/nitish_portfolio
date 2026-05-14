import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, CheckCircle2, Building2 } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeading from "../components/SectionHeading";
import { experiences } from "../data/portfolio";
import { fadeUp, slideInLeft, staggerContainer } from "../utils/animations";

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="bg-[#080808]">
      <SectionHeading
        label="Experience"
        title="Where I've worked"
        subtitle="My professional journey and the impact I've made."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent" />

        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            variants={staggerContainer}
            className={`relative flex items-start gap-8 mb-16 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } flex-col md:flex-row pl-8 md:pl-0`}
          >
            {/* Timeline dot */}
            <motion.div
              variants={fadeUp}
              className="absolute left-0 md:left-1/2 -translate-x-1/2 top-6 z-10"
            >
              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 ring-4 ring-[#080808]" />
            </motion.div>

            {/* Content */}
            <motion.div
              variants={slideInLeft}
              className={`w-full md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
            >
              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 transition-all group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center">
                      <Building2 size={18} className="text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight">{exp.role}</h3>
                      <p className="text-cyan-400 text-sm font-medium">{exp.company}</p>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium">
                    {exp.type}
                  </span>
                </div>

                {/* Meta */}
                <div className="flex flex-wrap gap-4 mb-5 text-white/40 text-xs">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={12} />
                    {exp.location}
                  </span>
                </div>

                {/* Achievements */}
                <ul className="space-y-2.5">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-white/60 text-sm leading-relaxed">
                      <CheckCircle2 size={14} className="text-cyan-400 mt-0.5 shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            {/* Spacer */}
            <div className="hidden md:block w-[calc(50%-2rem)]" />
          </motion.div>
        ))}

        {/* End dot */}
        <div className="absolute left-0 md:left-1/2 bottom-0 -translate-x-1/2">
          <div className="w-3 h-3 rounded-full bg-white/20 ring-2 ring-[#080808]" />
        </div>
      </div>

      {/* Looking for next role banner */}
      <motion.div
        variants={fadeUp}
        className="mt-16 max-w-2xl mx-auto p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Briefcase size={18} className="text-cyan-400" />
          <span className="text-white font-semibold">Looking for new opportunities</span>
        </div>
        <p className="text-white/50 text-sm">
          Open to full-time roles, freelance projects, and exciting collaborations.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
