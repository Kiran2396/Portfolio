import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, Code, Layers, ShieldCheck, Database, Award, Milestone } from 'lucide-react';

import { projects, type Project } from '../data/portfolio';
import { Card3D } from '../components/Card3D';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openCaseStudy = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden'; // Lock background scrolling
  };

  const closeCaseStudy = () => {
    setSelectedProject(null);
    document.body.style.overflow = ''; // Unlock scrolling
  };

  return (
    <section id="projects" className="py-24 px-6 relative max-w-7xl mx-auto scroll-mt-12">
      {/* Background spotlights */}
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[30%] left-[5%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[110px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">04 // The Works</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Featured Engineering Projects
        </h2>
        <p className="text-sm text-slate-455 mt-2 max-w-xl mx-auto md:mx-0">
          Click any card to read the complete architectural case study, detailing problem statement, solution, challenges, and user flows.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="cursor-pointer" onClick={() => openCaseStudy(project)}>
            <Card3D className="p-6 sm:p-8 h-full flex flex-col justify-between group hover:border-purple-500/30">
              <div>
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-white/5 text-slate-300 font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-white/5 text-slate-400 font-semibold">
                      +{project.techStack.length - 3} more
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="text-xl sm:text-2xl font-black text-slate-100 mb-3 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Short bullets */}
                <ul className="text-xs text-slate-400 flex flex-col gap-2 mb-8">
                  {project.highlights.slice(0, 2).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* View actions row */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-auto" onClick={(e) => e.stopPropagation()}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded bg-slate-900/60 border border-white/10 text-slate-200 hover:border-white/20 hover:bg-slate-900/80 transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer text-center"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-white" />
                  <span>View Repository</span>
                </a>
                <button
                  onClick={() => openCaseStudy(project)}
                  className="flex-1 py-2 px-3 rounded bg-gradient-to-r from-blue-600 via-indigo-650 to-purple-650 hover:shadow-[0_0_15px_rgba(139,92,246,0.35)] text-white hover:scale-[1.01] active:scale-[0.98] transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer border border-transparent"
                >
                  <Eye className="w-3.5 h-3.5 text-white" />
                  <span>Case Study</span>
                </button>
              </div>
            </Card3D>
          </div>
        ))}
      </div>

      {/* Case Study Full Screen Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-full z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end p-0 sm:p-4 md:p-6"
            onClick={closeCaseStudy}
          >
            {/* Modal Body Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full max-w-3xl h-full bg-[#090d16] border-l border-white/10 shadow-2xl flex flex-col justify-between overflow-y-auto no-scrollbar relative"
              onClick={(e) => e.stopPropagation()} // Prevent closing
            >
              {/* Close Button */}
              <button 
                onClick={closeCaseStudy}
                className="absolute top-4 right-4 p-2 rounded-full border border-white/10 bg-slate-900 text-slate-400 hover:text-white hover:border-white/20 transition-colors z-30 cursor-pointer shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Banner Top */}
              <div className="p-6 sm:p-8 border-b border-white/5 bg-slate-900/40 relative">
                {/* Tech tag list */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.techStack.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-purple-950/45 text-purple-300 border border-purple-900/40 font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {selectedProject.title}
                </h3>
                <p className="text-slate-400 text-xs font-mono mt-1 font-bold">SYSTEM ARCHITECTURAL CASE STUDY</p>
              </div>

              {/* Scrollable Content Body */}
              <div className="p-6 sm:p-8 flex flex-col gap-8 flex-1">
                {/* Grid Problem vs Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Problem */}
                  <div className="p-5 rounded-lg bg-rose-950/10 border border-rose-900/20">
                    <h4 className="text-xs font-mono text-rose-300 uppercase tracking-widest mb-2.5 flex items-center gap-1.5 font-bold">
                      <ShieldCheck className="w-4 h-4 text-rose-400" />
                      The Problem
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {selectedProject.caseStudy.problem}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="p-5 rounded-lg bg-emerald-950/10 border border-emerald-900/20">
                    <h4 className="text-xs font-mono text-emerald-300 uppercase tracking-widest mb-2.5 flex items-center gap-1.5 font-bold">
                      <Award className="w-4 h-4 text-emerald-400" />
                      The Solution
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {selectedProject.caseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* System Architecture */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-mono text-slate-200 uppercase tracking-widest flex items-center gap-2 font-bold">
                    <Layers className="w-4 h-4 text-purple-400" />
                    Stack Architecture Layers
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {selectedProject.caseStudy.architecture.map((arch, i) => (
                      <li key={i} className="text-sm text-slate-350 pl-4 border-l border-purple-500/40 leading-relaxed">
                        {arch}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Features & Challenges */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Features */}
                  <div className="flex flex-col gap-3">
                    <h4 className="text-xs font-mono text-slate-200 uppercase tracking-widest flex items-center gap-2 font-bold">
                      <Code className="w-4 h-4 text-purple-400" />
                      Key Capabilities
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {selectedProject.caseStudy.features.map((feat, i) => (
                        <li key={i} className="text-xs text-slate-350 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Challenges solved */}
                  <div className="flex flex-col gap-3">
                    <h4 className="text-xs font-mono text-slate-200 uppercase tracking-widest flex items-center gap-2 font-bold">
                      <Database className="w-4 h-4 text-purple-400" />
                      Challenges Resolved
                    </h4>
                    <p className="text-xs text-slate-350 leading-relaxed border-l-2 border-indigo-500/40 pl-3">
                      {selectedProject.caseStudy.challenges}
                    </p>
                  </div>
                </div>

                {/* Visual Workflow Steps */}
                <div className="flex flex-col gap-4 mt-4">
                  <h4 className="text-xs font-mono text-slate-200 uppercase tracking-widest flex items-center gap-2 font-bold">
                    <Milestone className="w-4 h-4 text-purple-400" />
                    Data Flow Workflow
                  </h4>
                  <div className="flex flex-col gap-4 relative">
                    {/* Visual Connector Line */}
                    <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-white/5" />

                    {selectedProject.caseStudy.workflowSteps.map((step, idx) => (
                      <div key={idx} className="flex gap-4 relative items-start">
                        {/* Number Node */}
                        <div className="w-8 h-8 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-xs font-mono text-purple-400 z-10 shrink-0 font-bold">
                          {idx + 1}
                        </div>
                        <div className="flex flex-col gap-1 mt-0.5">
                          <span className="text-sm font-bold text-slate-250">{step.title}</span>
                          <span className="text-xs text-slate-400 leading-relaxed">{step.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Close Bar Bottom */}
              <div className="p-6 bg-slate-900/30 border-t border-white/5 flex justify-between items-center">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-650 to-purple-650 hover:shadow-[0_0_15px_rgba(139,92,246,0.35)] text-white hover:scale-[1.01] transition-all text-xs font-semibold font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-white" />
                  <span>View Repository</span>
                </a>
                <button 
                  onClick={closeCaseStudy}
                  className="px-5 py-2.5 rounded-lg bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors text-xs font-semibold font-mono cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
