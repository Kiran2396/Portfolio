import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/portfolio';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative max-w-5xl mx-auto scroll-mt-12">
      {/* Background design accents */}
      <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">03 // The Career</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Work Experience Timeline
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative border-l border-white/10 ml-4 md:ml-6 flex flex-col gap-12">
        {experience.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative pl-8 md:pl-10"
          >
            {/* Pulsing Timeline Node */}
            <div className="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border border-purple-500 flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.3)]">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
            </div>

            {/* Exp Card Content */}
            <div className="glass-panel p-6 sm:p-8 rounded-xl relative group hover:border-purple-500/25 transition-all duration-300">
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors pointer-events-none" />

              {/* Title Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-100 tracking-tight group-hover:text-purple-300 transition-colors flex items-center gap-2">
                    <Briefcase className="w-4.5 h-4.5 text-purple-400 shrink-0" />
                    {exp.role}
                  </h3>
                  <span className="text-sm font-semibold text-slate-400">{exp.company}</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Achievements List */}
              <ul className="flex flex-col gap-3.5 text-slate-300 text-sm mb-6 leading-relaxed">
                {exp.highlights.map((highlight, hIdx) => {
                  const isDbOpt = highlight.includes('SQL query') || highlight.includes('20%');
                  return (
                    <li key={hIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
                      <span className={isDbOpt ? 'text-white font-semibold text-glow' : ''}>
                        {highlight}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Skills tags */}
              <div className="border-t border-white/5 pt-5">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2.5">Skills Leveraged:</span>
                <div className="flex flex-wrap gap-2">
                  {exp.skillsUsed.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-purple-950/45 text-purple-300 border border-purple-900/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
