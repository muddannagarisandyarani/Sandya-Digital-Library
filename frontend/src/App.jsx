import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import HomeDashboardPage from './pages/HomeDashboardPage';
import HackathonsPage from './pages/HackathonsPage';
import ProjectsPage from './pages/ProjectsPage';
import SkillLearnPage from './pages/SkillLearnPage';
import CertificationsPage from './pages/CertificationsPage';
import CareersPage from './pages/CareersPage';
import CareerDetailPage from './pages/CareerDetailPage';
import CloudComputingPage from './pages/CloudComputingPage';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <Routes>
              <Route path="/" element={<HomeDashboardPage />} />
              <Route path="/hackathons" element={<HackathonsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/skills" element={<SkillLearnPage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/careers/:slug" element={<CareerDetailPage />} />
              <Route path="/cloud-computing" element={<CloudComputingPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="border-t border-slate-200 dark:border-slate-800/80 py-5 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
            Sandya&apos;s Digital Library • Personal Academic &amp; Technical Hub • M. Sandya Rani
          </footer>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
