import { motion } from "framer-motion";
import { Award, Code2, Layers, Palette, Server, Zap } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../data/portfolio";
import { fadeUp, staggerContainer } from "../utils/animations";

const iconMap: Record<string, React.ElementType> = {
  award: Award,
  code: Code2,
  layers: Layers,
  palette: Palette,
  server: Server,
  zap: Zap,
};

export default function CertificationsSection() {
  return (
    <SectionWrapper id="certifications" className="bg-[#080808]">
      <SectionHeading
        label="Certifications"
        title="Continuous learning"
        subtitle="Courses and certifications I've completed to stay sharp and current."
      />

      <motion.div
        variants={staggerContainer}
        className="grid sm:grid-cols-2 md:grid-cols-3 gap-5"
      >
        {certifications.map((cert) => {
          const Icon = iconMap[cert.icon] ?? Award;
          return (
            <motion.div
              key={cert.title}
              variants={fadeUp}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group p-5 rounded-2xl bg-white/[0.025] border border-white/5 hover:border-white/10 transition-all cursor-default"
            >
              <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br ${cert.color} border border-white/10`}>
                <Icon size={18} className="text-white/80" />
              </div>

              <h3 className="text-white font-semibold text-sm leading-snug mb-1.5 group-hover:text-white transition-colors">
                {cert.title}
              </h3>
              <p className="text-white/40 text-xs mb-3">{cert.issuer}</p>

              <div className="flex items-center justify-between">
                <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/50">
                  {cert.year}
                </span>
                <Award size={14} className="text-white/20 group-hover:text-white/40 transition-colors" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
