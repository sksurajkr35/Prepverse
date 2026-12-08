import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { CoolBackdrop } from './components/CoolBackdrop';

import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { DSAPracticePage } from './pages/DSAPracticePage';
import { CodeArenaPage } from './pages/CodeArenaPage';
import { AptitudePage } from './pages/AptitudePage';
import { MockTestsPage } from './pages/MockTestsPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CoreCSPage } from './pages/CoreCSPage';
import { InterviewPrepPage } from './pages/InterviewPrepPage';
import { AIMentorPage } from './pages/AIMentorPage';
import { StudyPlanPage } from './pages/StudyPlanPage';
import { ResumeBuilderPage } from './pages/ResumeBuilderPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminPage } from './pages/AdminPage';

const PAGES: Record<string, React.FC> = {
  dashboard: DashboardPage, dsa: DSAPracticePage, compiler: CodeArenaPage,
  aptitude: AptitudePage, 'mock-tests': MockTestsPage, companies: CompaniesPage,
  'core-cs': CoreCSPage, interview: InterviewPrepPage, 'ai-mentor': AIMentorPage,
  'study-plan': StudyPlanPage, resume: ResumeBuilderPage, 'resume-builder': ResumeBuilderPage,
  leaderboard: LeaderboardPage, analytics: AnalyticsPage, profile: ProfilePage,
  settings: SettingsPage, admin: AdminPage,
};

const AppContent: React.FC = () => {
  const { activeTab, isAuthenticated } = useApp();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  if (activeTab === 'landing' || !isAuthenticated) {
    return (
      <div className="relative min-h-screen bg-bg font-sans text-fg selection:bg-brand selection:text-white">
        <CoolBackdrop />
        <div className="relative z-10"><LandingPage /></div>
      </div>
    );
  }

  const Page = PAGES[activeTab] ?? DashboardPage;

  return (
    <div className="relative flex min-h-screen flex-col bg-bg font-sans text-fg antialiased selection:bg-brand selection:text-white">
      <CoolBackdrop />
      <CommandPalette />
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="print:hidden"><Navbar onMenuClick={() => setSidebarOpen(true)} /></div>
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 gap-6 overflow-hidden px-3 py-4 sm:px-6 print:p-0">
          <div className="shrink-0 print:hidden"><Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <main className="custom-scrollbar min-w-0 flex-1 overflow-y-auto pb-12 pr-1 animate-fade-up print:overflow-visible" key={activeTab}>
            <Page />
          </main>
        </div>
      </div>
    </div>
  );
};

export const App: React.FC = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;