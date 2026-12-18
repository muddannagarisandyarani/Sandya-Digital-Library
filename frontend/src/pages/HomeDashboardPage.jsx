import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Cloud,
  Compass,
  Database,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import StudentIdCard, { DEFAULT_STUDENT_PROFILE } from '../components/StudentIdCard';
import EditProfileModal from '../components/EditProfileModal';
import { EXTERNAL_SUBJECTS } from '../components/Navbar';
import { api } from '../services/api';

const QUICK_ACCESS_CARDS = [
  {
    id: 'data-science',
    title: 'Data Science',
    description: '5 modules, 10 lab experiments, Python runner & Matplotlib plots.',
    icon: Database,
    url: 'https://muddannagarisandyarani.github.io/Ds-lab/',
    external: true,
    badge: 'External Lab',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description: 'Cloud Computing Lab modules, experiments & cloud resources.',
    icon: Cloud,
    url: 'https://muddannagarisandyarani.github.io/Cloud-Computing-Lab/profile',
    external: true,
    badge: 'External Lab',
    gradient: 'from-sky-500 to-indigo-600',
  },
  {
    id: 'cloud-modules',
    title: 'Cloud Computing Modules',
    description: 'Module 1 to Module 5 organized separately with dedicated syllabus topics.',
    icon: Layers,
    to: '/cloud-computing',
    external: false,
    badge: '5 Modules',
    gradient: 'from-cyan-500 to-sky-600',
  },
  {
    id: 'hackathons',
    title: 'Hackathons',
    description: 'Maintain records, problem statements, teams & certificates.',
    icon: Trophy,
    to: '/hackathons',
    external: false,
    badge: '5 Slots',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Track builds, tech stacks, GitHub links, live demos & previews.',
    icon: FolderGit2,
    to: '/projects',
    external: false,
    badge: 'Portfolio',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'skill-learn',
    title: 'Skill Learn',
    description: 'Structured courses, topics, subtopics & automatic progress tracking.',
    icon: BookOpen,
    to: '/skills',
    external: false,
    badge: 'LMS',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    id: 'certifications',
    title: 'Certifications',
    description: 'Store earned certificates, verification links & PDF previews.',
    icon: Award,
    to: '/certifications',
    external: false,
    badge: 'Vault',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    id: 'careers',
    title: 'Careers',
    description: 'Explore 14 tech roles with roadmaps, skills & interview prep.',
    icon: Briefcase,
    to: '/careers',
    external: false,
    badge: '14 Roles',
    gradient: 'from-blue-600 to-indigo-600',
  },
];

function formatTimeAgo(dateStr) {
  if (!dateStr) return '';
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function HomeDashboardPage() {
  const [profile, setProfile] = useState(DEFAULT_STUDENT_PROFILE);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [summary, setSummary] = useState(null);
  const [dbMode, setDbMode] = useState('');
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    try {
      const [profRes, sumRes, healthRes] = await Promise.all([
        api.getProfile(),
        api.getDashboardSummary(),
        api.getHealth().catch(() => null),
      ]);
      if (profRes?.data) setProfile(profRes.data);
      if (sumRes?.data) setSummary(sumRes.data);
      if (healthRes?.db?.mode) setDbMode(healthRes.db.mode);
    } catch (err) {
      console.warn('Dashboard fetch notice:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleSaveProfile = async (updated) => {
    const res = await api.updateProfile(updated);
    if (res?.data) setProfile(res.data);
  };

  const handleSubjectClick = (subj) => {
    api.recordActivity({
      type: 'subject',
      title: subj.name || subj.title,
      subtitle: subj.subtitle || subj.description,
      link: subj.url,
      isExternal: true,
      refId: subj.id,
    });
  };

  const learning = summary?.learning || {
    overallProgress: 0,
    completedCourses: 0,
    ongoingCourses: 0,
    remainingTopics: 0,
    totalTopics: 0,
    completedTopics: 0,
  };
  const totalCertifications = summary?.totalCertifications ?? 0;
  const totalProjects = summary?.totalProjects ?? 0;
  const careerPrep = summary?.careerPreparation || {
    exploredRoles: 0,
    totalRoles: 14,
    progressPercentage: 0,
  };
  const recentActivity = summary?.recentActivity || [];

  const recentSubjects = recentActivity.filter((a) => a.type === 'subject').slice(0, 4);
  const recentTopics = recentActivity
    .filter((a) => a.type === 'topic' || a.type === 'course')
    .slice(0, 4);
  const recentProjects = recentActivity.filter((a) => a.type === 'project').slice(0, 4);
  const recentCerts = recentActivity.filter((a) => a.type === 'certification').slice(0, 4);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Section: Full-width Intro Card (without Hero Heading) + Full-width Student Profile Banner */}
      <section className="space-y-6">
        {/* Intro & Quick Actions */}
        <div className="rounded-2xl glass-card p-6 lg:p-7 relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                <span>Personal Academic &amp; Technical Hub</span>
              </div>
              {dbMode && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>
                    {dbMode === 'mongodb-atlas'
                      ? 'MongoDB Atlas'
                      : dbMode === 'browser-storage'
                      ? 'Browser Storage'
                      : 'Persistent Local DB'}
                  </span>
                </span>
              )}
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              <strong>Sandya&apos;s Digital Library</strong> unifies your B.Tech Computer Science
              (Data Science) journey at <strong>{profile.college}</strong>—connecting your
              independent Data Science and Cloud Computing labs alongside your hackathons,
              projects, structured learning tracker, certifications, and placement roadmap.
            </p>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
              {/* Quick Navigation Buttons */}
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Skill Learn</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-cyan-500/50 text-xs font-semibold transition-all"
                >
                  <FolderGit2 className="w-4 h-4 text-cyan-500" />
                  <span>Manage Projects</span>
                </Link>
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-cyan-500/50 text-xs font-semibold transition-all"
                >
                  <Compass className="w-4 h-4 text-indigo-500" />
                  <span>Explore Careers</span>
                </Link>
              </div>

              {/* External Lab Direct Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                  Connected Labs:
                </span>
                {EXTERNAL_SUBJECTS.map((subj) => {
                  const Icon = subj.icon;
                  return (
                    <a
                      key={subj.id}
                      href={subj.url}
                      target="_self"
                      onClick={() => handleSubjectClick(subj)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 hover:border-cyan-500/50 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all"
                    >
                      <Icon className="w-3.5 h-3.5 text-cyan-500" />
                      <span>{subj.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Student Profile ID Card */}
        <StudentIdCard profile={profile} onEditProfile={() => setEditProfileOpen(true)} />
      </section>

      {/* Learning Overview Metrics */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-500" />
              <span>Learning &amp; Academic Overview</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time metrics calculated from your persisted courses, topics, projects, and certifications
            </p>
          </div>
        </div>

        {/* Overall Progress Bar Card */}
        <div className="rounded-2xl glass-card p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Overall Learning Progress
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {learning.completedTopics} of {learning.totalTopics} topics completed across{' '}
                  {learning.totalCourses || 0} courses
                </p>
              </div>
            </div>
            <span className="text-2xl font-extrabold text-cyan-600 dark:text-cyan-400">
              {loading ? '...' : `${learning.overallProgress}%`}
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${learning.overallProgress}%` }}
            />
          </div>
        </div>

        {/* 6 Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            {
              label: 'Completed Courses',
              value: learning.completedCourses,
              icon: CheckCircle2,
              color: 'text-emerald-500 bg-emerald-500/10',
              to: '/skills',
            },
            {
              label: 'Ongoing Courses',
              value: learning.ongoingCourses,
              icon: Clock,
              color: 'text-cyan-500 bg-cyan-500/10',
              to: '/skills',
            },
            {
              label: 'Remaining Topics',
              value: learning.remainingTopics,
              icon: Layers,
              color: 'text-amber-500 bg-amber-500/10',
              to: '/skills',
            },
            {
              label: 'Certifications',
              value: totalCertifications,
              icon: Award,
              color: 'text-pink-500 bg-pink-500/10',
              to: '/certifications',
            },
            {
              label: 'Total Projects',
              value: totalProjects,
              icon: FolderGit2,
              color: 'text-blue-500 bg-blue-500/10',
              to: '/projects',
            },
            {
              label: 'Career Prep',
              value: `${careerPrep.progressPercentage}%`,
              sub: `${careerPrep.exploredRoles}/${careerPrep.totalRoles} roles`,
              icon: Target,
              color: 'text-violet-500 bg-violet-500/10',
              to: '/careers',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.label}
                to={stat.to}
                className="rounded-2xl glass-card glass-card-hover p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl ${stat.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {loading ? '—' : stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                  {stat.sub && (
                    <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                      {stat.sub}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Quick Access
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Jump directly into your subjects, records, learning tracker, and career preparation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_ACCESS_CARDS.map((card) => {
            const Icon = card.icon;
            const inner = (
              <div className="h-full rounded-2xl glass-card glass-card-hover p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.gradient} text-white flex items-center justify-center shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      {card.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-cyan-600 dark:text-cyan-400 pt-2 border-t border-slate-200 dark:border-slate-800/70">
                  <span>{card.external ? 'Open Website' : 'Open Section'}</span>
                  {card.external ? (
                    <ExternalLink className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </div>
              </div>
            );

            if (card.external) {
              return (
                <a
                  key={card.id}
                  href={card.url}
                  target="_self"
                  onClick={() => handleSubjectClick(card)}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link key={card.id} to={card.to}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recently Accessed */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-500" />
            <span>Recently Accessed</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Persistently tracked activity across your subjects, studied topics, projects, and certifications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Recent Subjects',
              items: recentSubjects,
              emptyText: 'Click Data Science or Cloud Computing to log subject visits.',
              icon: Layers,
            },
            {
              title: 'Studied Topics & Courses',
              items: recentTopics,
              emptyText: 'Add or update courses and topics in Skill Learn.',
              icon: BookOpen,
            },
            {
              title: 'Updated Projects',
              items: recentProjects,
              emptyText: 'Add or update projects in the Projects section.',
              icon: FolderGit2,
            },
            {
              title: 'Added Certifications',
              items: recentCerts,
              emptyText: 'Upload certifications in the Certifications section.',
              icon: Award,
            },
          ].map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.title} className="rounded-2xl glass-card p-4 space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                  <Icon className="w-4 h-4 text-cyan-500" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                    {group.title}
                  </h3>
                </div>

                {group.items.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 py-3 leading-relaxed">
                    {group.emptyText}
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item._id || `${item.type}-${item.title}`}>
                        {item.isExternal ? (
                          <a
                            href={item.link}
                            target="_self"
                            className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {item.subtitle}
                              </div>
                            </div>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {formatTimeAgo(item.accessedAt)}
                            </span>
                          </a>
                        ) : (
                          <Link
                            to={item.link || '/'}
                            className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {item.subtitle}
                              </div>
                            </div>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {formatTimeAgo(item.accessedAt)}
                            </span>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <EditProfileModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
