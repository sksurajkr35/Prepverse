import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { CoolBackdrop } from './components/CoolBackdrop';
import { cn } from './components/ui';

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
  dashboard: DashboardPage,
  dsa: DSAPracticePage,
  compiler: CodeArenaPage,
  aptitude: AptitudePage,
  'mock-tests': MockTestsPage,
  companies: CompaniesPage,
  'core-cs': CoreCSPage,
  interview: InterviewPrepPage,
  'ai-mentor': AIMentorPage,
  'study-plan': StudyPlanPage,
  resume: ResumeBuilderPage,
  'resume-builder': ResumeBuilderPage,
  leaderboard: LeaderboardPage,
  analytics: AnalyticsPage,
  profile: ProfilePage,
  settings: SettingsPage,
  admin: AdminPage,
};

const AppContent: React.FC = () => {
  const { activeTab, isAuthenticated } = useApp();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  if (activeTab === 'landing' || !isAuthenticated) {
    return (
      <div className="relative min-h-screen overflow-x-clip bg-bg font-sans text-fg selection:bg-brand selection:text-white">
        <CoolBackdrop />
        <div className="relative z-10">
          <LandingPage />
        </div>
      </div>
    );
  }

  const Page = PAGES[activeTab] ?? DashboardPage;
  const isMentor = activeTab === 'ai-mentor';

  return (
    <div
      className={cn(
        'relative flex flex-col overflow-x-clip bg-bg font-sans text-fg antialiased selection:bg-brand selection:text-white',
        isMentor ? 'h-screen overflow-hidden' : 'min-h-screen'
      )}
    >
      <CoolBackdrop />
      <CommandPalette />

      <div
        className={cn(
          'relative z-10 flex flex-col',
          isMentor ? 'h-full min-h-0' : 'min-h-screen'
        )}
      >
        <div className="print:hidden">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
        </div>

        <div
          className={cn(
            'relative mx-auto flex w-full max-w-[1440px] items-start gap-6 px-3 sm:px-6 print:p-0',
            isMentor
              ? 'min-h-0 flex-1 overflow-hidden py-3'
              : 'flex-1 py-4'
          )}
        >
          <div className="shrink-0 print:hidden">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>

          <main
            key={activeTab}
            className={cn(
              'min-w-0 flex-1 animate-fade-up print:overflow-visible',
              isMentor
                ? 'h-full min-h-0 self-stretch overflow-hidden'
                : 'pb-12'
            )}
          >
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