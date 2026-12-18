import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Briefcase,
  Award,
  ChevronDown,
  Cloud,
  Database,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Home,
  Layers,
  Menu,
  Moon,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';

export const EXTERNAL_SUBJECTS = [
  {
    id: 'data-science',
    name: 'Data Science',
    subtitle: 'Modules, 10 Labs, Python & Plots',
    url: 'https://muddannagarisandyarani.github.io/Ds-lab/',
    icon: Database,
    accent: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'cloud-computing',
    name: 'Cloud Computing',
    subtitle: 'Cloud Lab Portal & Modules',
    url: 'https://muddannagarisandyarani.github.io/Cloud-Computing-Lab/profile',
    icon: Cloud,
    accent: 'from-sky-500 to-indigo-600',
  },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setSubjectsOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSubjectsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleOpenSubject = (subject) => {
    setSubjectsOpen(false);
    setMobileOpen(false);
    api.recordActivity({
      type: 'subject',
      title: subject.name,
      subtitle: subject.subtitle,
      link: subject.url,
      isExternal: true,
      refId: subject.id,
    });
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
      isActive
        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/25'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800/60'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 dark:bg-[#050a16]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Top-left Application Logo & Name */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-5 h-5 text-white" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white dark:border-[#050a16]" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              Sandya&apos;s Digital Library
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Academic &amp; Technical Hub
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 dark:bg-[#0b1329]/80 p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </NavLink>

          {/* Subjects Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSubjectsOpen((o) => !o)}
              aria-expanded={subjectsOpen}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                subjectsOpen
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Subjects</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  subjectsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {subjectsOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700/80 shadow-2xl p-2 z-50 animate-fadeIn">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Existing Digital Libraries
                </div>
                {EXTERNAL_SUBJECTS.map((subj) => {
                  const Icon = subj.icon;
                  return (
                    <a
                      key={subj.id}
                      href={subj.url}
                      target="_self"
                      onClick={() => handleOpenSubject(subj)}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${subj.accent} text-white flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 truncate">
                            {subj.name}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {subj.subtitle}
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-500 shrink-0" />
                    </a>
                  );
                })}
                <div className="my-1.5 border-t border-slate-200 dark:border-slate-800" />
                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Subject Syllabus Modules
                </div>
                <Link
                  to="/cloud-computing"
                  onClick={() => setSubjectsOpen(false)}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 truncate">
                        Cloud Computing Modules
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        5 Separate Modules &amp; Topics
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/hackathons" className={navLinkClass}>
            <Trophy className="w-3.5 h-3.5" />
            <span>Hackathons</span>
          </NavLink>

          <NavLink to="/projects" className={navLinkClass}>
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Projects</span>
          </NavLink>

          <NavLink to="/skills" className={navLinkClass}>
            <BookOpen className="w-3.5 h-3.5" />
            <span>Skill Learn</span>
          </NavLink>

          <NavLink to="/certifications" className={navLinkClass}>
            <Award className="w-3.5 h-3.5" />
            <span>Certifications</span>
          </NavLink>

          <NavLink to="/careers" className={navLinkClass}>
            <Briefcase className="w-3.5 h-3.5" />
            <span>Careers</span>
          </NavLink>
        </nav>

        {/* Right Controls: Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 text-xs font-semibold transition-all cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a16] px-4 py-3 space-y-1.5 animate-fadeIn">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-4 h-4" />
            <span>Home</span>
          </NavLink>

          <div className="pt-1 pb-1">
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Subjects (External Labs)
            </div>
            <div className="space-y-1 pl-2">
              {EXTERNAL_SUBJECTS.map((subj) => {
                const Icon = subj.icon;
                return (
                  <a
                    key={subj.id}
                    href={subj.url}
                    target="_self"
                    onClick={() => handleOpenSubject(subj)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-cyan-500" />
                      <span>{subj.name}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                );
              })}
              <NavLink to="/cloud-computing" className={navLinkClass}>
                <Layers className="w-4 h-4" />
                <span>Cloud Computing Modules (5)</span>
              </NavLink>
            </div>
          </div>

          <NavLink to="/hackathons" className={navLinkClass}>
            <Trophy className="w-4 h-4" />
            <span>Hackathons</span>
          </NavLink>
          <NavLink to="/projects" className={navLinkClass}>
            <FolderGit2 className="w-4 h-4" />
            <span>Projects</span>
          </NavLink>
          <NavLink to="/skills" className={navLinkClass}>
            <BookOpen className="w-4 h-4" />
            <span>Skill Learn</span>
          </NavLink>
          <NavLink to="/certifications" className={navLinkClass}>
            <Award className="w-4 h-4" />
            <span>Certifications</span>
          </NavLink>
          <NavLink to="/careers" className={navLinkClass}>
            <Briefcase className="w-4 h-4" />
            <span>Careers</span>
          </NavLink>
        </div>
      )}
    </header>
  );
}
