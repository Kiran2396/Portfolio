import React from 'react';
import { Star, GitFork, BookOpen, Users, FolderKanban, ArrowUpRight } from 'lucide-react';
import { githubDashboardMock } from '../data/portfolio';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export const GithubDashboard: React.FC = () => {
  const { profile, repositories, contributions } = githubDashboardMock;

  // Determine contribution block color based on intensity
  const getContributionColor = (count: number) => {
    if (count === 0) return 'bg-slate-900 border border-white/5';
    if (count <= 1) return 'bg-purple-950/40';
    if (count <= 2) return 'bg-purple-800/50';
    if (count <= 4) return 'bg-purple-600/70';
    return 'bg-purple-400';
  };

  return (
    <section id="github" className="py-24 px-6 relative max-w-7xl mx-auto scroll-mt-12">
      {/* Background gradients */}
      <div className="absolute top-[10%] right-[10%] w-72 h-72 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="flex flex-col mb-16 text-center md:text-left">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">07 // Open Source</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          GitHub Developer Dashboard
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
      </div>

      {/* Dashboard container */}
      <div className="glass-panel rounded-xl border border-white/10 overflow-hidden flex flex-col gap-6 p-6 sm:p-8 shadow-xl">
        
        {/* Profile Info Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <img 
              src={profile.avatarUrl} 
              alt={profile.username}
              className="w-14 h-14 rounded-full border border-white/10 bg-slate-900 shrink-0 shadow-md" 
            />
            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                {profile.username}
                <a 
                  href="https://github.com/Kiran2396" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-purple-450 transition-colors"
                >
                  <GithubIcon />
                </a>
              </h3>
              <p className="text-xs text-slate-400 max-w-md mt-0.5 font-medium">{profile.bio}</p>
            </div>
          </div>

          {/* Key GitHub Stats */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-semibold">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/5 text-slate-300">
              <BookOpen className="w-3.5 h-3.5 text-slate-450" />
              <span>{profile.publicRepos} Repositories</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/5 text-slate-300">
              <Users className="w-3.5 h-3.5 text-slate-450" />
              <span>{profile.followers} Followers &middot; {profile.following} Following</span>
            </div>
          </div>
        </div>

        {/* Grid: Calendar vs Repositories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Contribution Calendar Grid */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div>
              <h4 className="text-sm font-bold text-slate-200 mb-1 font-sans">Commit Activity Matrix</h4>
              <p className="text-[11px] text-slate-400 leading-normal font-medium">Activity dashboard representing code updates and database query optimizations.</p>
            </div>

            {/* Calendar Blocks */}
            <div className="p-4 rounded-lg bg-slate-950/60 border border-white/5 flex flex-col gap-2 shadow-inner">
              <div className="grid grid-flow-col auto-cols-max gap-1">
                {contributions.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-1">
                    {week.map((count, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 hover:scale-125 hover:shadow-[0_0_8px_rgba(139,92,246,0.5)] ${getContributionColor(count)}`}
                        title={`${count} contributions`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mt-2 font-bold">
                <span>Jan</span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 bg-slate-900 rounded-sm border border-white/5" />
                  <div className="w-2.5 h-2.5 bg-purple-950/40 rounded-sm" />
                  <div className="w-2.5 h-2.5 bg-purple-800/50 rounded-sm" />
                  <div className="w-2.5 h-2.5 bg-purple-600/70 rounded-sm" />
                  <div className="w-2.5 h-2.5 bg-purple-400 rounded-sm" />
                  <span>More</span>
                </div>
                <span>Dec</span>
              </div>
            </div>
          </div>

          {/* Right: Featured Repos list */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <FolderKanban className="w-4 h-4 text-purple-400" />
              Active Repositories
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {repositories.map((repo, idx) => (
                <a
                  key={idx}
                  href="https://github.com/Kiran2396"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-lg bg-slate-900/40 border border-white/10 hover:border-purple-500/30 hover:bg-slate-900/80 transition-all group flex flex-col justify-between min-h-[120px] shadow-sm hover:shadow"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <span className="text-sm font-bold text-slate-200 group-hover:text-purple-300 transition-colors font-mono tracking-tight truncate">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-purple-400 transition-colors shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed mb-4 line-clamp-2">
                      {repo.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400 font-bold">
                    <div className="flex items-center gap-1.5">
                      <div 
                        className="w-2.5 h-2.5 rounded-full" 
                        style={{ backgroundColor: repo.languageColor }}
                      />
                      <span>{repo.language}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-slate-500" />
                      <span>{repo.stars}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <GitFork className="w-3 h-3 text-slate-500" />
                      <span>{repo.forks}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
