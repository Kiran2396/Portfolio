import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal, Download, Send, Server, Database, Code2 } from 'lucide-react';
import profilePhoto from '../assets/photo.jpg';

export const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    'Full Stack Developer',
    'Backend Systems Engineer',
    'Java Database Expert',
    'DevOps & Cloud Practitioner'
  ];

  useEffect(() => {
    let timer: any;
    const fullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText((prev) => fullText.substring(0, prev.length + 1));
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText((prev) => fullText.substring(0, prev.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          return;
        }
      }
      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen flex flex-col justify-center items-center relative px-6 py-20 text-center overflow-hidden"
    >
      {/* Background visual spotlight */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Floating Technology Node Elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden hidden md:block">
        {/* Node 1: Java (Server) */}
        <motion.div 
          className="absolute top-[18%] left-[12%] flex items-center gap-2 px-3.5 py-2 rounded-full border border-orange-500/20 bg-slate-900/80 shadow-[0_4px_20px_rgba(249,115,22,0.12)] text-orange-400 font-mono text-xs font-semibold"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Server className="w-3.5 h-3.5 text-orange-400" />
          <span>Java 21</span>
        </motion.div>
        
        {/* Node 2: Spring Boot (Shield) */}
        <motion.div 
          className="absolute top-[28%] right-[12%] flex items-center gap-2 px-3.5 py-2 rounded-full border border-emerald-500/20 bg-slate-900/80 shadow-[0_4px_20px_rgba(16,185,129,0.12)] text-emerald-400 font-mono text-xs font-semibold"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Code2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Spring Boot</span>
        </motion.div>

        {/* Node 3: React */}
        <motion.div 
          className="absolute bottom-[25%] left-[15%] flex items-center gap-2 px-3.5 py-2 rounded-full border border-blue-500/20 bg-slate-900/80 shadow-[0_4px_20px_rgba(59,130,246,0.12)] text-blue-400 font-mono text-xs font-semibold"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Database className="w-3.5 h-3.5 text-blue-400" />
          <span>React.js</span>
        </motion.div>

        {/* Node 4: Docker */}
        <motion.div 
          className="absolute bottom-[30%] right-[15%] flex items-center gap-2 px-3.5 py-2 rounded-full border border-cyan-500/20 bg-slate-900/80 shadow-[0_4px_20px_rgba(6,182,212,0.12)] text-cyan-400 font-mono text-xs font-semibold"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>Docker</span>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Profile Image with Animated Gradient Border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="relative mb-8 group"
        >
          {/* Pulsing Back Glow */}
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-xl opacity-35 group-hover:opacity-55 transition-opacity duration-500 animate-pulse" />
          
          {/* Animated Gradient Rotating Ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-600 p-[3px] animate-[spin_8s_linear_infinite]" />
          
          {/* Floating Avatar Container */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full overflow-hidden bg-slate-950 p-[2.5px]"
          >
            <img
              src={profilePhoto}
              alt="Kamandula Kiran Kumar"
              className="w-full h-full object-cover rounded-full select-none"
            />
          </motion.div>
        </motion.div>

        {/* Welcome Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/5 bg-slate-900/60 text-blue-400 text-xs font-mono font-semibold mb-6 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" />
          <span>Open for Opportunities</span>
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent pb-4 select-none"
        >
          Full Stack Developer &amp; Backend Engineer
        </motion.h1>

        {/* Dynamic Typing Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-10 sm:h-12 flex items-center justify-center mb-6 font-mono"
        >
          <span className="text-lg sm:text-xl md:text-2xl text-purple-400 font-bold tracking-tight">
            Specializing in {currentText}
          </span>
          <span className="w-1.5 h-5 bg-purple-450 ml-1.5 animate-pulse shrink-0" />
        </motion.div>

        {/* Subtitle Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-10 font-normal"
        >
          Building scalable web applications, secure backend systems, and modern user experiences using React, TypeScript, Spring Boot, and cloud technologies.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center sm:w-auto"
        >
          {/* Explore Projects */}
          <button
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-650 to-purple-650 text-white font-semibold hover:shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer font-medium"
          >
            <span>Explore Case Studies</span>
            <ArrowUpRight className="w-4 h-4 text-white" />
          </button>

          {/* View Resume / Print */}
          <button
            onClick={handlePrintResume}
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-slate-900/80 border border-white/10 text-slate-300 hover:border-white/20 hover:text-white active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm font-semibold"
          >
            <Download className="w-4 h-4 text-slate-400" />
            <span>Print / Save CV</span>
          </button>

          {/* Contact Me Quick Button */}
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-slate-900/40 border border-white/10 text-cyan-400 hover:border-cyan-500/30 hover:bg-slate-900/70 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer font-semibold"
          >
            <Send className="w-4 h-4" />
            <span>Contact Me</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer opacity-70 hover:opacity-100"
        onClick={() => scrollToSection('about')}
      >
        <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Scroll Down</span>
        <div className="w-5 h-9 rounded-full border-2 border-slate-700 p-1 flex justify-center">
          <motion.div 
            className="w-1.5 h-1.5 bg-purple-500 rounded-full"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};
