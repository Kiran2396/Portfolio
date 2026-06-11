import { motion } from 'framer-motion';
import { TerminalMockup } from '../components/TerminalMockup';
import { GraduationCap, Code2, Cpu } from 'lucide-react';
import { education } from '../data/portfolio';
import profilePhoto from '../assets/photo.jpg';

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative max-w-7xl mx-auto scroll-mt-12">
      {/* Background gradients */}
      <div className="absolute top-[20%] right-[5%] w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[10%] left-[5%] w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">01 // The Engineer</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          About Me &amp; Core Competencies
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side: Bio & Education */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          {/* Main Story */}
          <div className="glass-panel p-6 sm:p-8 rounded-xl flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-4 border-b border-white/5">
              <img
                src={profilePhoto}
                alt="Kamandula Kiran Kumar"
                loading="lazy"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-white/10 shrink-0 shadow-md"
              />
              <div className="text-center sm:text-left">
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 justify-center sm:justify-start">
                  <Code2 className="w-5 h-5 text-purple-400" />
                  Software Engineering Philosophy
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Kamandula Kiran Kumar</p>
              </div>
            </div>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              I am a passionate Full-Stack developer who enjoys engineering clean backend APIs and designing fast, interactive frontends. I specialize in building end-to-end architectures that scale under heavy traffic.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              My engineering strategy revolves around code structural logic, database normalization, and runtime efficiency. Through query tuning, I have successfully reduced legacy database load times by <strong className="text-white font-semibold">20%</strong>.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="glass-panel p-6 sm:p-8 rounded-xl flex flex-col gap-6">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-purple-400" />
              Academic Foundation
            </h3>
            
            <div className="flex flex-col gap-6">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-6 border-l border-white/10 flex flex-col gap-1.5">
                  <div className="absolute w-2.5 h-2.5 rounded-full bg-purple-500 -left-[5.5px] top-1.5 shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <span className="text-sm font-bold text-slate-200">{edu.institution}</span>
                    <span className="text-xs font-mono text-purple-300 font-bold px-2 py-0.5 rounded bg-purple-950/40 border border-purple-900/40 w-fit mt-1 sm:mt-0">{edu.score}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">{edu.degree} &middot; {edu.specialization}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Terminal Simulation */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          <div className="mb-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 mb-2 justify-center lg:justify-start">
              <Cpu className="w-5 h-5 text-purple-400" />
              Interactive Lab Console
            </h3>
            <p className="text-xs text-slate-400 text-center lg:text-left leading-relaxed">
              Test and run developer processes directly. Choose a tab to trigger compiler scripts or query structures.
            </p>
          </div>
          <TerminalMockup />
        </motion.div>
      </div>
    </section>
  );
};

