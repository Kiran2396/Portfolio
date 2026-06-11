import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Card3D } from '../components/Card3D';
import { skillCategories } from '../data/portfolio';
import { Server, Laptop, Database, Cpu, Milestone, Wrench } from 'lucide-react';

const categoryIcons: Record<string, ReactNode> = {
  'Frontend': <Laptop className="w-5 h-5 text-blue-400" />,
  'Backend': <Server className="w-5 h-5 text-purple-400" />,
  'Databases': <Database className="w-5 h-5 text-cyan-400" />,
  'Cloud & DevOps': <Cpu className="w-5 h-5 text-indigo-400" />,
  'Tools': <Wrench className="w-5 h-5 text-slate-400" />,
  'Core Concepts': <Milestone className="w-5 h-5 text-violet-450" />,
};

export const Skills = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="skills" className="py-24 px-6 relative max-w-7xl mx-auto scroll-mt-12">
      {/* Background radial highlight */}
      <div className="absolute top-[40%] left-[10%] w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">02 // The Tooling</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Technical Stack &amp; Knowledge Map
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Grid of Skill Categories */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skillCategories.map((cat, idx) => (
          <motion.div key={idx} variants={cardVariants}>
            <Card3D className="p-6 h-full flex flex-col justify-between">
              <div>
                {/* Header info */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-5">
                  <div className="p-2 rounded bg-slate-900 border border-white/5">
                    {categoryIcons[cat.category] || <Milestone className="w-5 h-5 text-slate-400" />}
                  </div>
                  <h3 className="text-sm font-bold text-slate-200 font-sans tracking-tight">{cat.category}</h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-col gap-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex flex-col gap-1.5 group">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-slate-300 font-medium group-hover:text-blue-400 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-slate-400 font-bold">{skill.level}%</span>
                      </div>
                      
                      {/* Bar Container */}
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-550 to-purple-600 shadow-[0_1px_8px_rgba(139,92,246,0.3)]"
                        />
                      </div>

                      {/* Tooltip Description */}
                      <span className="text-[10px] text-slate-400 font-light mt-0.5 leading-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-0 group-hover:h-auto overflow-hidden">
                        {skill.description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card3D>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

