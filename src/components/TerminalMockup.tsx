import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Play, RotateCcw, Server, Database, ShieldCheck, Cpu } from 'lucide-react';

interface LogLine {
  text: string;
  type: 'cmd' | 'info' | 'success' | 'warning' | 'error' | 'code';
  delay?: number;
}

export const TerminalMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'server' | 'database' | 'test' | 'docker'>('server');
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  const workflowLogs: Record<'server' | 'database' | 'test' | 'docker', LogLine[]> = {
    server: [
      { text: 'mvn spring-boot:run', type: 'cmd' },
      { text: '  .   ____          _            __ _ _', type: 'code' },
      { text: ' /\\\\ / ___ \'_ __ _ _(_)_ __  __ _ \\\\ \\\\ \\\\ \\\\', type: 'code' },
      { text: '( ( )\\___ | \'_ | \'_| | \'_ \\/ _` | \\\\ \\\\ \\\\ \\\\', type: 'code' },
      { text: ' \\\\/  ___)| |_)| | | | | || (_| |  ) ) ) )', type: 'code' },
      { text: '  \'  |____| .__|_| |_|_|_| |_\'__, | / / / /', type: 'code' },
      { text: ' =========|_|==============|___/=/_/_/_/', type: 'code' },
      { text: ' :: Spring Boot ::                (v3.2.0)', type: 'info' },
      { text: 'Starting PortfolioBackendApplication...', type: 'info' },
      { text: 'HikariPool-1 - Starting...', type: 'info' },
      { text: 'HikariPool-1 - Start completed (MySQL database connected successfully)', type: 'success' },
      { text: 'HHH000412: Hibernate ORM core version 6.4.1.Final', type: 'info' },
      { text: 'Initialized JPA EntityManagerFactory for persistence unit default', type: 'success' },
      { text: 'Configuring SecurityFilter: JWT validation layer active.', type: 'info' },
      { text: 'Mapped URL path [/api/v1/auth/login] onto AuthenticationController', type: 'info' },
      { text: 'Mapped URL path [/api/v1/pets/**] onto PetAdoptionController', type: 'info' },
      { text: 'Tomcat initialized on port(s): 8080 (http)', type: 'info' },
      { text: 'PortfolioBackendApplication started in 2.845 seconds.', type: 'success' },
    ],
    database: [
      { text: 'mysql -u kiran -p -e "SELECT p.name, p.status, u.email FROM pets p LEFT JOIN adoptions a ON p.id = a.pet_id LEFT JOIN users u ON a.user_id = u.id LIMIT 4;"', type: 'cmd' },
      { text: '+-----------+-----------+--------------------------+', type: 'code' },
      { text: '| pet_name  | status    | user_email               |', type: 'code' },
      { text: '+-----------+-----------+--------------------------+', type: 'code' },
      { text: '| Buddy     | ADOPTED   | client.john@gmail.com    |', type: 'code' },
      { text: '| Luna      | PENDING   | kirankumarca966@gmail.com|', type: 'code' },
      { text: '| Bella     | AVAILABLE | NULL                     |', type: 'code' },
      { text: '| Rocky     | AVAILABLE | NULL                     |', type: 'code' },
      { text: '+-----------+-----------+--------------------------+', type: 'code' },
      { text: '4 rows in set (0.04 sec)', type: 'success' },
      { text: 'Database query executed with query index [IDX_PET_STATUS]. Load reduction: 20%.', type: 'success' },
    ],
    test: [
      { text: 'npm run test', type: 'cmd' },
      { text: 'PASS  src/tests/auth.test.ts (4.12s)', type: 'success' },
      { text: '  ✓ JWT Token generation sets proper claims (22ms)', type: 'success' },
      { text: '  ✓ Expired token returns 401 Unauthorized (8ms)', type: 'success' },
      { text: 'PASS  src/tests/petService.test.ts (2.85s)', type: 'success' },
      { text: '  ✓ Fetch available pets returns valid schema (14ms)', type: 'success' },
      { text: '  ✓ Update status commits atomic MySQL transaction (35ms)', type: 'success' },
      { text: 'Test Suites: 2 passed, 2 total', type: 'info' },
      { text: 'Tests:       4 passed, 4 total', type: 'success' },
      { text: 'Snapshots:   0 total', type: 'info' },
      { text: 'Time:        7.32s, estimated 8s', type: 'info' },
      { text: 'Ran all test suites. Integration assertions verified.', type: 'success' },
    ],
    docker: [
      { text: 'docker-compose up --build -d', type: 'cmd' },
      { text: 'Creating network "portfolio-network" with driver "bridge"', type: 'info' },
      { text: 'Building backend-service...', type: 'info' },
      { text: 'Step 1/8 : FROM maven:3.9.6-eclipse-temurin-21 AS build', type: 'code' },
      { text: 'Step 5/8 : FROM eclipse-temurin:21-jre-jammy', type: 'code' },
      { text: 'Successfully built backend-service image (sha256:4f89d3a)', type: 'success' },
      { text: 'Creating database-service ... done', type: 'success' },
      { text: 'Creating backend-service ... done', type: 'success' },
      { text: 'Creating frontend-service ... done', type: 'success' },
      { text: 'Container status: ONLINE [localhost:80, localhost:8080]', type: 'success' },
    ]
  };

  const runSimulation = (tab: 'server' | 'database' | 'test' | 'docker') => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsExecuting(true);
    setLogs([]);
    let index = 0;
    const currentWorkflow = workflowLogs[tab];

    const printNextLine = () => {
      if (index < currentWorkflow.length) {
        const line = currentWorkflow[index];
        if (line) {
          setLogs((prev) => [...prev, line]);
        }
        index++;
        const delay = currentWorkflow[index - 1]?.type === 'code' ? 50 : 250;
        timeoutRef.current = window.setTimeout(printNextLine, delay);
      } else {
        setIsExecuting(false);
      }
    };

    printNextLine();
  };

  useEffect(() => {
    runSimulation(activeTab);
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [activeTab]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);


  return (
    <div className="w-full rounded-xl overflow-hidden border border-slate-200/85 bg-slate-950 shadow-xl relative">
      {/* Top Bar / Shell Controls */}

      <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500" />
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-xs text-slate-500 font-mono ml-2">bash - kiran@portfolio</span>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-[10px] text-slate-400 font-mono font-medium">Interactive Demo</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-950/70 border-b border-slate-900 overflow-x-auto no-scrollbar">
        <button
          onClick={() => !isExecuting && setActiveTab('server')}
          disabled={isExecuting}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-mono border-r border-slate-900 transition-colors ${
            activeTab === 'server'
              ? 'bg-slate-900 text-cyan-400 border-b-2 border-b-cyan-500'
              : 'text-slate-500 hover:text-slate-300'
          } ${isExecuting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Server className="w-3.5 h-3.5" />
          Spring Boot
        </button>
        <button
          onClick={() => !isExecuting && setActiveTab('database')}
          disabled={isExecuting}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-mono border-r border-slate-900 transition-colors ${
            activeTab === 'database'
              ? 'bg-slate-900 text-cyan-400 border-b-2 border-b-cyan-500'
              : 'text-slate-500 hover:text-slate-300'
          } ${isExecuting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Database className="w-3.5 h-3.5" />
          MySQL Shell
        </button>
        <button
          onClick={() => !isExecuting && setActiveTab('test')}
          disabled={isExecuting}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-mono border-r border-slate-900 transition-colors ${
            activeTab === 'test'
              ? 'bg-slate-900 text-cyan-400 border-b-2 border-b-cyan-500'
              : 'text-slate-500 hover:text-slate-300'
          } ${isExecuting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          NPM Test Suite
        </button>
        <button
          onClick={() => !isExecuting && setActiveTab('docker')}
          disabled={isExecuting}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-mono transition-colors ${
            activeTab === 'docker'
              ? 'bg-slate-900 text-cyan-400 border-b-2 border-b-cyan-500'
              : 'text-slate-500 hover:text-slate-300'
          } ${isExecuting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Cpu className="w-3.5 h-3.5" />
          Docker Compose
        </button>
      </div>

      {/* Screen Area */}
      <div 
        ref={scrollRef}
        className="h-80 bg-slate-950 p-4 font-mono text-xs overflow-y-auto leading-relaxed text-slate-300 select-all relative"
      >
        <div className="absolute inset-0 terminal-overlay pointer-events-none opacity-[0.05]" />
        
        {logs.map((log, i) => {
          if (!log || !log.type) return null;
          if (log.type === 'cmd') {

            return (
              <div key={i} className="mb-2 text-white flex items-start gap-1">
                <span className="text-cyan-500 font-bold shrink-0">$</span>
                <span>{log.text}</span>
              </div>
            );
          }
          if (log.type === 'success') {
            return <div key={i} className="text-emerald-400 font-medium mb-1 pl-4">✓ {log.text}</div>;
          }
          if (log.type === 'code') {
            return <div key={i} className="text-slate-400 whitespace-pre font-light opacity-90">{log.text}</div>;
          }
          if (log.type === 'error') {
            return <div key={i} className="text-rose-400 mb-1 pl-4">✗ {log.text}</div>;
          }
          return <div key={i} className="text-slate-400 mb-1 pl-4">{log.text}</div>;
        })}
        
        {isExecuting && (
          <div className="flex items-center gap-1 mt-2 text-cyan-400 animate-pulse pl-4">
            <span className="w-1.5 h-3 bg-cyan-400 shrink-0" />
            <span>Executing...</span>
          </div>
        )}
      </div>

      {/* Footer controls */}
      <div className="bg-slate-950 px-4 py-2 border-t border-slate-900 flex justify-between items-center">
        <span className="text-[10px] text-slate-600 font-mono">Environment: Java 21 LTS / React 19 / Docker / MySQL</span>
        <button
          onClick={() => !isExecuting && runSimulation(activeTab)}
          disabled={isExecuting}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-mono font-medium border border-slate-800 transition-colors ${
            isExecuting
              ? 'bg-slate-900/50 text-slate-600 cursor-not-allowed'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          {isExecuting ? <RotateCcw className="w-3 h-3 animate-spin text-slate-600" /> : <Play className="w-3 h-3 text-cyan-400" />}
          Re-run Code
        </button>
      </div>
    </div>
  );
};
