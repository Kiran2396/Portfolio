import { motion } from 'framer-motion';
import { Card3D } from '../components/Card3D';
import { Award, ExternalLink, Cpu, Cloud } from 'lucide-react';
import { certifications } from '../data/portfolio';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 relative max-w-7xl mx-auto scroll-mt-12">
      {/* Background visual spotlight */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">06 // Credentials</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Certifications &amp; Endorsements
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {certifications.map((cert, idx) => {
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <Card3D className="p-6 h-full flex flex-col justify-between group hover:border-purple-500/20 shadow-sm">
                <div className="flex flex-col gap-6">
                  {/* Badge Logo / Top Indicator */}
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-lg border ${
                      cert.iconType === 'aws'
                        ? 'bg-amber-950/40 border-amber-900/30 text-amber-400'
                        : cert.iconType === 'oracle'
                        ? 'bg-rose-950/40 border-rose-900/30 text-rose-400'
                        : 'bg-blue-950/40 border-blue-900/30 text-blue-400'
                    }`}>
                      {cert.iconType === 'aws' && <Cloud className="w-6 h-6" />}
                      {cert.iconType === 'oracle' && <Cpu className="w-6 h-6" />}
                      {cert.iconType === 'ibm' && <Award className="w-6 h-6" />}
                    </div>
                    
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                      Verified
                    </span>
                  </div>

                  {/* Title & Info */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-black text-slate-100 leading-snug tracking-tight group-hover:text-purple-300 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-semibold">
                      Issued by: <strong className="text-slate-200">{cert.issuer}</strong>
                    </p>
                  </div>
                </div>

                {/* Footer link action button */}
                <div className="mt-8 pt-4 border-t border-white/5 flex flex-col gap-3">
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-650 hover:shadow-[0_0_15px_rgba(139,92,246,0.35)] hover:scale-[1.01] active:scale-[0.98] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5 text-white" />
                  </a>
                </div>
              </Card3D>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
