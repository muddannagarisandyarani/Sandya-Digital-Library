import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  FolderGit2,
  Layers,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';
import { getCareerRoleBySlug } from '../data/careerRoles';
import { api } from '../services/api';

export default function CareerDetailPage() {
  const { slug } = useParams();
  const role = getCareerRoleBySlug(slug);

  const [progress, setProgress] = useState({
    exploredRoles: [],
    targetRoles: [],
    completedRoadmapSteps: {},
  });

  useEffect(() => {
    if (!role) return;
    let active = true;
    api
      .getCareerProgress()
      .then((res) => {
        if (!active || !res?.data) return;
        const current = res.data;
        const explored = Array.from(new Set([...(current.exploredRoles || []), role.slug]));
        setProgress({ ...current, exploredRoles: explored });

        // Automatically record that this role was explored
        api
          .updateCareerProgress({
            exploredRoles: explored,
            lastViewedRole: { slug: role.slug, title: role.title },
          })
          .catch(() => {});
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [role]);

  if (!role) {
    return (
      <div className="rounded-3xl glass-card p-10 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Career role not found</h2>
        <Link
          to="/careers"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Careers</span>
        </Link>
      </div>
    );
  }

  const isTarget = (progress.targetRoles || []).includes(role.slug);
  const completedSteps = progress.completedRoadmapSteps?.[role.slug] || [];
  const stepPct = Math.round((completedSteps.length / role.roadmap.length) * 100);

  const toggleTargetRole = async () => {
    const currentTargets = progress.targetRoles || [];
    const nextTargets = isTarget
      ? currentTargets.filter((s) => s !== role.slug)
      : [...currentTargets, role.slug];
    setProgress((p) => ({ ...p, targetRoles: nextTargets }));
    await api.updateCareerProgress({ targetRoles: nextTargets }).catch(() => {});
  };

  const toggleRoadmapStep = async (stepId) => {
    const current = progress.completedRoadmapSteps?.[role.slug] || [];
    const nextRoleSteps = current.includes(stepId)
      ? current.filter((id) => id !== stepId)
      : [...current, stepId];
    const nextMap = {
      ...(progress.completedRoadmapSteps || {}),
      [role.slug]: nextRoleSteps,
    };
    setProgress((p) => ({ ...p, completedRoadmapSteps: nextMap }));
    await api.updateCareerProgress({ completedRoadmapSteps: nextMap }).catch(() => {});
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Breadcrumb & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-cyan-500">
            Home
          </Link>
          <span>/</span>
          <Link to="/careers" className="hover:text-cyan-500">
            Careers
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-semibold">{role.title}</span>
        </div>

        <Link
          to="/careers"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-500"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All 14 Careers</span>
        </Link>
      </div>

      {/* Role Hero Banner */}
      <div className="rounded-3xl glass-card p-6 lg:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-bold">
              <Briefcase className="w-3.5 h-3.5" />
              {role.category} • Career Exploration Guide
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {role.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
              {role.shortSummary}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTargetRole}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 ${
              isTarget
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{isTarget ? 'Target Role Saved' : 'Mark as Target Role'}</span>
          </button>
        </div>
      </div>

      {/* Sections 1, 2, 3: Overview, Job Description, Roles & Responsibilities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-2xl glass-card p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-cyan-500" />
              <span>1. Role Overview</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {role.overview}
            </p>
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              2. Job Description
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {role.jobDescription}
            </p>
          </div>
        </section>

        <section className="rounded-2xl glass-card p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-500" />
            <span>3. Roles and Responsibilities</span>
          </h2>
          <ul className="space-y-2.5">
            {role.responsibilities.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Section 4: Required Technical Skills (Why & Where Used) */}
      <section className="rounded-2xl glass-card p-5 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Code2 className="w-4 h-4 text-emerald-500" />
          <span>4. Required Technical Skills (Why They Matter &amp; Where Used)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {role.technicalSkills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 space-y-2"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{skill.name}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong className="text-cyan-600 dark:text-cyan-400">Why it matters: </strong>
                {skill.why}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong className="text-emerald-600 dark:text-emerald-400">Where used: </strong>
                {skill.whereUsed}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5 & 6: Core Concepts & Technologies/Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-5 rounded-2xl glass-card p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-violet-500" />
            <span>5. Core Concepts to Learn</span>
          </h2>
          <ul className="space-y-2">
            {role.coreConcepts.map((c, i) => (
              <li
                key={i}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-7 rounded-2xl glass-card p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-amber-500" />
            <span>6. Technologies and Tools</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {role.technologies.map((tech) => (
              <div
                key={tech.name}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1.5"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{tech.name}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  <strong>Used for:</strong> {tech.purpose}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <strong>Why it matters:</strong> {tech.whyMatters}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Section 7: Interactive Learning Roadmap */}
      <section className="rounded-2xl glass-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            7. Learning Roadmap (Beginner → Advanced)
          </h2>
          <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400">
            {completedSteps.length}/{role.roadmap.length} milestones checked ({stepPct}%)
          </span>
        </div>

        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-300"
            style={{ width: `${stepPct}%` }}
          />
        </div>

        <div className="space-y-2.5">
          {role.roadmap.map((step) => {
            const done = completedSteps.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => toggleRoadmapStep(step.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  done
                    ? 'bg-emerald-500/10 border-emerald-500/40'
                    : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-cyan-500/50'
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    done ? 'text-emerald-500' : 'text-slate-400'
                  }`}
                />
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-bold uppercase">
                      {step.level}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{step.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 8 & 10: Projects to Build & Career Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-2xl glass-card p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-emerald-500" />
            <span>8. Projects to Build</span>
          </h2>
          <ul className="space-y-2">
            {role.projectsToBuild.map((proj, i) => (
              <li
                key={i}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                {i + 1}. {proj}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl glass-card p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <span>10. Career Opportunities</span>
          </h2>
          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <div className="text-[11px] font-bold uppercase text-slate-400 mb-1.5">
                Related Job Titles
              </div>
              <div className="flex flex-wrap gap-1.5">
                {role.careerOpportunities.relatedTitles.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase text-slate-400">Growth Path</div>
              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                {role.careerOpportunities.growthPath}
              </p>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase text-slate-400">Outlook</div>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                {role.careerOpportunities.outlook}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Section 9: Interview Preparation */}
      <section className="rounded-2xl glass-card p-5 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-pink-500" />
          <span>9. Interview Preparation</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold uppercase text-cyan-600 dark:text-cyan-400">
              Important Technical Topics
            </div>
            <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
              {role.interviewPrep.technicalTopics.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400">
              Sample Programming / Practical Questions
            </div>
            <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
              {role.interviewPrep.programmingQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold uppercase text-violet-600 dark:text-violet-400">
              Frequently Asked Concepts
            </div>
            <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
              {role.interviewPrep.frequentlyAskedConcepts.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold uppercase text-pink-600 dark:text-pink-400">
              HR &amp; Practical Coding Preparation
            </div>
            <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
              {role.interviewPrep.hrPreparation.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
            <p className="text-xs text-slate-600 dark:text-slate-400 pt-1">
              <strong>Practical Prep:</strong> {role.interviewPrep.practicalCoding}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
