import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Compass,
  Info,
  Search,
} from 'lucide-react';
import { CAREER_ROLES } from '../data/careerRoles';
import { api } from '../services/api';

export default function CareersPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [progress, setProgress] = useState({
    exploredRoles: [],
    targetRoles: [],
    completedRoadmapSteps: {},
  });

  useEffect(() => {
    api
      .getCareerProgress()
      .then((res) => {
        if (res?.data) setProgress(res.data);
      })
      .catch(() => {});
  }, []);

  const categories = ['All', ...Array.from(new Set(CAREER_ROLES.map((r) => r.category)))];

  const filtered = CAREER_ROLES.filter((r) => {
    const matchCat = category === 'All' || r.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.shortSummary.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const exploredSet = new Set(progress.exploredRoles || []);
  const targetSet = new Set(progress.targetRoles || []);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Career Exploration &amp; Placement Prep</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Careers
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Detailed roadmaps, real-world technology explanations, project ideas, and interview
            preparation across 14 technical career paths.
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-2xl glass-card text-xs font-semibold flex items-center gap-3 shrink-0">
          <Compass className="w-4 h-4 text-cyan-500" />
          <span>
            Explored: <strong>{exploredSet.size}</strong> / {CAREER_ROLES.length} roles
          </span>
        </div>
      </div>

      {/* Explicit Disclaimer Banner */}
      <div className="rounded-2xl bg-blue-500/10 border border-blue-500/25 p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
          <strong>Career Exploration Guide:</strong> These 14 roles represent career pathways and
          placement preparation roadmaps available to a B.Tech Computer Science (Data Science)
          student—not claims of existing job experience or qualifications.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles (e.g. Data Scientist, SDE, Cloud, DevOps)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* 14 Career Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((role, idx) => {
          const isExplored = exploredSet.has(role.slug);
          const isTarget = targetSet.has(role.slug);
          const completedSteps = (progress.completedRoadmapSteps?.[role.slug] || []).length;
          const totalSteps = role.roadmap.length;

          return (
            <Link
              key={role.slug}
              to={`/careers/${role.slug}`}
              className="rounded-2xl glass-card glass-card-hover p-5 flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                    {role.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isTarget && (
                      <span
                        title="Target Role"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 text-[10px] font-bold"
                      >
                        <Bookmark className="w-3 h-3" />
                        Target
                      </span>
                    )}
                    {isExplored && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-500"
                        title="Explored"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {idx + 1}. {role.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {role.shortSummary}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Roadmap Progress</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    {completedSteps} / {totalSteps} steps
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  <span>Open Full Preparation Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
