import { useState } from 'react';
import { Monitor, ShieldCheck, Cpu, Database, Layers } from 'lucide-react';

interface ArchNode {
  id: string;
  name: string;
  sub: string;
  details: string[];
  techs: string[];
}

export const EngineeringShowcase = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('frontend');

  const nodes: ArchNode[] = [
    {
      id: 'frontend',
      name: 'Frontend Client Layer',
      sub: 'Single Page Application (React / TS)',
      details: [
        'React state handles route views and form inputs.',
        'Axios client utilizes request interceptors to auto-inject JWT tokens.',
        'Responsive layout fits layout viewports (Mobile, Desktop).',
        'Virtual DOM minimizes redraw latency on inventory filters.'
      ],
      techs: ['React.js', 'TypeScript', 'Tailwind CSS', 'Axios']
    },
    {
      id: 'auth',
      name: 'Authentication Layer (JWT)',
      sub: 'Security Gate & Filter Interceptors',
      details: [
        'Spring Security filters intercept all HTTP requests.',
        'Authenticates token signatures and decodes credentials.',
        'Rejects requests immediately with 401 Unauthorized status on token expiration.',
        'Stores secure sessions stateless to support scalable horizontal nodes.'
      ],
      techs: ['JWT Authentication', 'Spring Security', 'Node.js Crypt']
    },
    {
      id: 'api',
      name: 'API Layer / Core Server',
      sub: 'Spring Boot & Express Controllers',
      details: [
        'Maps URL query routes directly into Java controllers.',
        'Processes transaction logic and maps request DTO parameters.',
        'Uses Hibernate persistent managers to link class objects to DB rows.',
        'Validates payload constraints before launching updates.'
      ],
      techs: ['Spring Boot', 'Hibernate ORM', 'Node.js / Express']
    },
    {
      id: 'db',
      name: 'Database / Persistence Layer',
      sub: 'Relational Database Management (MySQL)',
      details: [
        'Houses relational schemas matching pets, adoptions, and providers.',
        'Optimizes load times by 20% using structured column indices.',
        'Maintains strict relational ACID compliance via transactions.',
        'Utilizes Connection Pool managers (HikariCP) for thread allocation.'
      ],
      techs: ['MySQL', 'PostgreSQL', 'Hibernate JPA', 'JDBC Drivers']
    }
  ];

  const activeNode = nodes.find(n => n.id === activeNodeId) || nodes[0];

  return (
    <section id="architecture" className="py-24 px-6 relative max-w-7xl mx-auto scroll-mt-12">
      {/* Background gradients */}
      <div className="absolute top-[30%] left-[5%] w-80 h-80 bg-purple-500/5 rounded-full blur-[110px] pointer-events-none -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">05 // The Architecture</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Engineering Architecture Showcase
        </h2>
        <p className="text-sm text-slate-400 mt-2 max-w-xl mx-auto md:mx-0">
          An interactive view of our system architecture. Click on any layer of the pipeline block to explore the components and details.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Visual Pipeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Pipeline visual */}
        <div className="lg:col-span-6 flex flex-col items-center relative gap-8 py-4">
          
          {/* Node 1: Frontend */}
          <div 
            onClick={() => setActiveNodeId('frontend')}
            className={`w-full max-w-md p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
              activeNodeId === 'frontend' 
                ? 'bg-blue-950/30 border-blue-500/40 shadow-[0_4px_16px_rgba(59,130,246,0.1)]' 
                : 'bg-slate-900/40 border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-2 rounded ${activeNodeId === 'frontend' ? 'bg-blue-600 text-white' : 'bg-slate-900 border border-white/5 text-blue-400'}`}>
                <Monitor className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Frontend Client</h4>
                <p className="text-[10px] text-slate-400 font-mono font-semibold">React / TS / Axios</p>
              </div>
            </div>
            {activeNodeId === 'frontend' && <span className="text-xs text-blue-400 font-mono font-bold animate-pulse">Active</span>}
          </div>

          {/* Connector 1 */}
          <div className="w-0.5 h-8 bg-gradient-to-b from-blue-500 to-purple-500 relative flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-blue-450 animate-ping absolute" />
          </div>

          {/* Node 2: Authentication */}
          <div 
            onClick={() => setActiveNodeId('auth')}
            className={`w-full max-w-md p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
              activeNodeId === 'auth' 
                ? 'bg-purple-950/30 border-purple-500/40 shadow-[0_4px_16px_rgba(139,92,246,0.1)]' 
                : 'bg-slate-900/40 border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-2 rounded ${activeNodeId === 'auth' ? 'bg-purple-600 text-white' : 'bg-slate-900 border border-white/5 text-purple-400'}`}>
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Security / Gateway</h4>
                <p className="text-[10px] text-slate-400 font-mono font-semibold">JWT Token Verification</p>
              </div>
            </div>
            {activeNodeId === 'auth' && <span className="text-xs text-purple-400 font-mono font-bold animate-pulse">Active</span>}
          </div>

          {/* Connector 2 */}
          <div className="w-0.5 h-8 bg-gradient-to-b from-purple-500 to-blue-500 relative flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-purple-450 animate-ping absolute" />
          </div>

          {/* Node 3: API Layer */}
          <div 
            onClick={() => setActiveNodeId('api')}
            className={`w-full max-w-md p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
              activeNodeId === 'api' 
                ? 'bg-blue-950/30 border-blue-500/40 shadow-[0_4px_16px_rgba(59,130,246,0.1)]' 
                : 'bg-slate-900/40 border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-2 rounded ${activeNodeId === 'api' ? 'bg-blue-600 text-white' : 'bg-slate-900 border border-white/5 text-blue-400'}`}>
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Application API Layer</h4>
                <p className="text-[10px] text-slate-400 font-mono font-semibold">Spring Boot / Controller</p>
              </div>
            </div>
            {activeNodeId === 'api' && <span className="text-xs text-blue-400 font-mono font-bold animate-pulse">Active</span>}
          </div>

          {/* Connector 3 */}
          <div className="w-0.5 h-8 bg-gradient-to-b from-blue-500 to-purple-500 relative flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-blue-450 animate-ping absolute" />
          </div>

          {/* Node 4: Database */}
          <div 
            onClick={() => setActiveNodeId('db')}
            className={`w-full max-w-md p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
              activeNodeId === 'db' 
                ? 'bg-purple-950/30 border-purple-500/40 shadow-[0_4px_16px_rgba(139,92,246,0.1)]' 
                : 'bg-slate-900/40 border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-2 rounded ${activeNodeId === 'db' ? 'bg-purple-600 text-white' : 'bg-slate-900 border border-white/5 text-purple-400'}`}>
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Persistence / DB</h4>
                <p className="text-[10px] text-slate-400 font-mono font-semibold">MySQL / Hibernate JPA</p>
              </div>
            </div>
            {activeNodeId === 'db' && <span className="text-xs text-purple-400 font-mono font-bold animate-pulse">Active</span>}
          </div>

        </div>

        {/* Right Side: Details box */}
        <div className="lg:col-span-6">
          <div className="glass-panel p-6 sm:p-8 rounded-xl border border-white/10 relative overflow-hidden shadow-sm">
            {/* Ambient subtle glow background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

            {/* Node Info Header */}
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">Layer Specs</span>
            </div>
            
            <h3 className="text-2xl font-extrabold text-white mb-1 tracking-tight">
              {activeNode.name}
            </h3>
            <p className="text-sm text-purple-400 font-mono mb-6 pb-4 border-b border-white/5 font-semibold">
              {activeNode.sub}
            </p>

            {/* Bullets details */}
            <div className="flex flex-col gap-4 mb-6">
              {activeNode.details.map((detail, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                  <span className="text-slate-300 text-sm leading-relaxed">{detail}</span>
                </div>
              ))}
            </div>

            {/* Technology badges */}
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2.5">Technologies Employed:</span>
              <div className="flex flex-wrap gap-2">
                {activeNode.techs.map((tech, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-slate-900 text-slate-300 border border-white/5 font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
