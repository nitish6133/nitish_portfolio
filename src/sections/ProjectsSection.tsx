import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github, Layers } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/portfolio";
import { fadeUp, staggerContainer } from "../utils/animations";

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const ySpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(ySpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <SectionWrapper id="projects" className="bg-[#060606]">
      <SectionHeading
        label="Projects"
        title="Things I've built"
        subtitle="A selection of projects that demonstrate my skills and problem-solving approach."
      />

      <motion.div variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <motion.div key={project.id} variants={fadeUp}>
            <TiltCard>
              <motion.div
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
                className="relative h-full rounded-2xl overflow-hidden bg-[#0d0d0d] border border-white/5 hover:border-white/15 transition-all group"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                    animate={{ scale: hoveredId === project.id ? 1.08 : 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-80`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/30 to-transparent" />

                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5" style={{ transform: "translateZ(10px)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Layers size={14} className="text-white/40" />
                    <h3 className="text-white font-bold text-lg">{project.name}</h3>
                  </div>

                  <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-white/60 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-white/5">
                    <motion.a
                      href={project.liveUrl}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 text-cyan-400 text-xs font-semibold hover:from-cyan-500/30 hover:to-blue-600/30 transition-all"
                    >
                      <ExternalLink size={12} />
                      Live Preview
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/8 text-white/60 text-xs font-semibold hover:bg-white/8 transition-colors"
                    >
                      <Github size={12} />
                      GitHub
                    </motion.a>
                  </div>
                </div>

                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    background: "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(6,182,212,0.04), transparent 40%)",
                  }}
                />
              </motion.div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
