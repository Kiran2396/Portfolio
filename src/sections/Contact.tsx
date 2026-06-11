import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { candidateInfo } from '../data/portfolio';
import confetti from 'canvas-confetti';

const GithubIcon: React.FC = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon: React.FC = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email.';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#3b82f6', '#8b5cf6', '#06b6d4']
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 relative max-w-7xl mx-auto scroll-mt-12">
      {/* Background visual spotlight */}
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">08 // Connect</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Get In Touch &amp; Hire Me
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Form and Contact channels grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left column: channels details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel p-6 sm:p-8 rounded-xl flex flex-col gap-4">
            <h3 className="text-lg font-bold text-slate-100 mb-2">Let's discuss opportunities</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              If you are looking for a backend engineer who understands scale, database optimizations, container deployments, and full-stack responsiveness, feel free to send a message.
            </p>
          </div>

          {/* Cards contact detail */}
          <div className="flex flex-col gap-4">
            {/* Email */}
            <a 
              href={`mailto:${candidateInfo.email}`}
              className="p-4 rounded-lg bg-slate-900/40 border border-white/10 hover:border-purple-500/30 hover:bg-slate-900/80 transition-all flex items-center gap-4 group shadow-md hover:shadow"
            >
              <div className="p-2.5 rounded bg-purple-950/45 text-purple-400 border border-purple-900/40 animate-pulse-slow">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide font-bold">Write an Email</span>
                <span className="text-sm font-bold text-slate-200 group-hover:text-purple-300 transition-colors">{candidateInfo.email}</span>
              </div>
            </a>

            {/* Phone */}
            <a 
              href={`tel:${candidateInfo.phone.replace(/\s+/g, '')}`}
              className="p-4 rounded-lg bg-slate-900/40 border border-white/10 hover:border-purple-500/30 hover:bg-slate-900/80 transition-all flex items-center gap-4 group shadow-md hover:shadow"
            >
              <div className="p-2.5 rounded bg-purple-950/45 text-purple-400 border border-purple-900/40">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide font-bold">Call Directly</span>
                <span className="text-sm font-bold text-slate-200 group-hover:text-purple-300 transition-colors">{candidateInfo.phone}</span>
              </div>
            </a>

            {/* GitHub */}
            <a 
              href={candidateInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-slate-900/40 border border-white/10 hover:border-purple-500/30 hover:bg-slate-900/80 transition-all flex items-center gap-4 group shadow-md hover:shadow"
            >
              <div className="p-2.5 rounded bg-purple-950/45 text-purple-400 border border-purple-900/40">
                <GithubIcon />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide font-bold">Explore Repository</span>
                <span className="text-sm font-bold text-slate-200 group-hover:text-purple-300 transition-colors">github.com/Kiran2396</span>
              </div>
            </a>

            {/* LinkedIn */}
            <a 
              href={candidateInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-slate-900/40 border border-white/10 hover:border-purple-500/30 hover:bg-slate-900/80 transition-all flex items-center gap-4 group shadow-md hover:shadow"
            >
              <div className="p-2.5 rounded bg-purple-950/45 text-purple-400 border border-purple-900/40">
                <LinkedinIcon />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide font-bold">Professional Network</span>
                <span className="text-sm font-bold text-slate-200 group-hover:text-purple-300 transition-colors">linkedin.com/in/kiran-kumar</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right column: form overlay */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-8 rounded-xl shadow-xl border border-white/10 bg-slate-900/20">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-purple-400" />
                    <span className="text-xs text-slate-450 font-mono font-bold uppercase tracking-wider">Secure Channel</span>
                  </div>

                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono text-slate-400 font-bold">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className={`px-4 py-3 rounded-lg bg-slate-950/60 border text-white text-sm outline-none transition-all focus:bg-slate-950 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] ${
                        errors.name ? 'border-red-500/40 bg-red-950/10' : 'border-white/10 hover:border-white/20'
                      }`}
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5 font-bold">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono text-slate-400 font-bold">Your Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. name@company.com"
                      className={`px-4 py-3 rounded-lg bg-slate-950/60 border text-white text-sm outline-none transition-all focus:bg-slate-950 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] ${
                        errors.email ? 'border-red-500/40 bg-red-950/10' : 'border-white/10 hover:border-white/20'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5 font-bold">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Subject Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono text-slate-400 font-bold">Subject (Optional)</label>
                    <input 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Full Stack Engineering role"
                      className="px-4 py-3 rounded-lg bg-slate-955/60 border border-white/10 hover:border-white/20 text-white text-sm outline-none transition-all focus:bg-slate-950 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono text-slate-400 font-bold">Message Body</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Write your details..."
                      className={`px-4 py-3 rounded-lg bg-slate-950/60 border text-white text-sm outline-none transition-all focus:bg-slate-950 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] resize-none ${
                        errors.message ? 'border-red-500/40 bg-red-950/10' : 'border-white/10 hover:border-white/20'
                      }`}
                    />
                    {errors.message && (
                      <span className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5 font-bold">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`mt-2 py-3.5 rounded-lg font-bold transition-all text-sm flex items-center justify-center gap-2 cursor-pointer ${
                      isSubmitting 
                        ? 'bg-slate-900/60 border border-white/5 text-slate-500 cursor-not-allowed shadow-none'
                        : 'bg-gradient-to-r from-blue-600 via-indigo-650 to-purple-650 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] text-white active:scale-[0.98]'
                    }`}
                  >
                    {isSubmitting ? (
                      <span>Validating &amp; Dispatching...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white" />
                        <span>Dispatch Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  className="flex flex-col items-center justify-center py-12 text-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-950/40 border border-emerald-900/30 flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2 tracking-tight">Message Dispatched!</h3>
                  <p className="text-slate-400 text-sm max-w-sm mb-8 font-semibold">
                    Thank you. Your message has been sent successfully. I will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-lg border border-white/10 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 hover:border-white/20 transition-colors text-xs font-bold font-mono cursor-pointer shadow-sm"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
