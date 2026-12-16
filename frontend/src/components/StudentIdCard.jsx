import React from 'react';
import {
  Camera,
  Edit3,
  ExternalLink,
  Globe,
  GraduationCap,
  Hash,
  Layers,
  Quote,
  User,
  UserCheck,
} from 'lucide-react';

export const DEFAULT_STUDENT_PROFILE = {
  name: 'M. Sandya Rani',
  rollNo: '24102A030063',
  branch: 'Data Science',
  section: '1',
  degree: 'B.Tech',
  college: 'Mohan Babu University',
  graduationYear: '2028',
  assistantProfessor: 'S.Bosubabu',
  quote: 'Small steps every day lead to big results.',
  photo: '/sandya.jpeg',
  github: 'https://github.com/muddannagarisandyarani',
  linkedin: 'https://www.linkedin.com/in/sandya-rani-3b547b378/',
  portfolio: '',
};

const GithubIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export function formatExternalUrl(val, prefix = 'https://') {
  if (!val || typeof val !== 'string' || !val.trim()) return '';
  const trimmed = val.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `${prefix}${trimmed}`;
}

export default function StudentIdCard({ profile = DEFAULT_STUDENT_PROFILE, onEditProfile }) {
  const data = { ...DEFAULT_STUDENT_PROFILE, ...profile };
  const basePath = import.meta.env.BASE_URL || '/';
  const photoSrc = data.photo?.startsWith('data:') || data.photo?.startsWith('http')
    ? data.photo
    : `${basePath}${(data.photo || 'sandya.jpeg').replace(/^\/+/, '')}`;

  const details = [
    { label: 'Roll No', value: data.rollNo, icon: Hash },
    { label: 'Branch', value: data.branch, icon: GraduationCap },
    { label: 'Section', value: data.section, icon: Layers },
    { label: 'Assistant Professor', value: data.assistantProfessor || 'S.Bosubabu', icon: UserCheck },
  ];

  const githubLink = formatExternalUrl(data.github, 'https://github.com/');
  const linkedinLink = formatExternalUrl(data.linkedin, 'https://www.linkedin.com/in/');
  const portfolioLink = formatExternalUrl(data.portfolio, 'https://');

  return (
    <div className="w-full rounded-2xl glass-card p-5 lg:p-6 relative overflow-hidden group/card">
      {/* Top 2px gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Side: Profile Photo + Student Details & Social Links */}
        <div className="lg:col-span-7 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {/* Student Photo */}
          <div className="relative shrink-0 group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-cyan-500/40 dark:border-cyan-400/40 p-1 bg-slate-100 dark:bg-slate-900 shadow-xl shadow-cyan-500/10 relative">
              <img
                src={photoSrc}
                alt={data.name}
                className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
              />
              {onEditProfile && (
                <button
                  type="button"
                  onClick={onEditProfile}
                  title="Click to edit profile"
                  className="absolute inset-1 rounded-xl bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-cyan-300 text-[10px] font-semibold transition-opacity duration-200 cursor-pointer"
                >
                  <Camera className="w-4 h-4 mb-0.5" />
                  <span>Change</span>
                </button>
              )}
            </div>
            <div className="absolute -bottom-2 -right-2 bg-cyan-500 text-slate-950 p-1.5 rounded-lg shadow-md">
              <User className="w-4 h-4 font-bold" />
            </div>
          </div>

          {/* Student Info Details */}
          <div className="space-y-2.5 text-center sm:text-left flex-1 min-w-0 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight truncate">
                {data.name}
              </h3>

              {onEditProfile && (
                <button
                  type="button"
                  id="btn-edit-student-profile"
                  onClick={onEditProfile}
                  className="self-center sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-cyan-500/20 border border-slate-300 dark:border-slate-700/80 hover:border-cyan-400/50 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 text-xs font-semibold shadow-sm transition-all cursor-pointer shrink-0"
                >
                  <Edit3 className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center sm:justify-start gap-2 text-slate-600 dark:text-slate-300"
                  >
                    <Icon className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span className="text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500 font-bold">:</span>
                    <span className="text-slate-900 dark:text-white font-semibold whitespace-nowrap">
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Social Links: GitHub & LinkedIn (+ Portfolio if set) */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/70">
              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700/90 border border-slate-300 dark:border-slate-700 hover:border-cyan-400/60 text-slate-800 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 text-xs font-medium transition-all shadow-sm"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              )}

              {linkedinLink && (
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0077b5]/10 hover:bg-[#0077b5]/20 border border-[#0077b5]/40 hover:border-[#0077b5]/70 text-sky-700 dark:text-sky-300 hover:text-sky-900 dark:hover:text-sky-200 text-xs font-medium transition-all shadow-sm"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              )}

              {portfolioLink && (
                <a
                  href={portfolioLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/35 text-indigo-700 dark:text-indigo-300 text-xs font-medium transition-all shadow-sm"
                >
                  <Globe className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Portfolio</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Motivational Quote Card with Glowing Accent Bar */}
        <div className="lg:col-span-5 h-full flex flex-col justify-center bg-slate-100/80 dark:bg-slate-900/60 rounded-xl p-5 border border-slate-200 dark:border-slate-800/80 relative">
          <Quote className="w-6 h-6 text-cyan-500/40 dark:text-cyan-400/40 absolute top-3 left-3" />
          <p className="text-sm sm:text-base italic text-slate-700 dark:text-slate-200 text-center font-medium px-4 pt-2">
            &ldquo;{data.quote || 'Small steps every day lead to big results.'}&rdquo;
          </p>
          <div className="mt-4 w-32 h-1.5 mx-auto rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 rounded-full animate-pulse-glow" />
          </div>
        </div>
      </div>
    </div>
  );
}
