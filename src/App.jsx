import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Notes from './pages/Notes';
import Pomodoro from './pages/Pomodoro';
import CalendarPage from './pages/CalendarPage';
import Profile from './pages/Profile';

import { initialTasks, initialNotes, userProfileData } from './data/dummyData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  // Lifted global runtime dashboard standard client state structures
  const [tasks, setTasks] = useState(initialTasks);
  const [notes, setNotes] = useState(initialNotes);
  const [userProfile, setUserProfile] = useState(userProfileData);

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard tasks={tasks} notes={notes} userProfile={userProfile} />;
      case 'tasks':
        return <Tasks tasks={tasks} setTasks={setTasks} />;
      case 'notes':
        return <Notes notes={notes} setNotes={setNotes} />;
      case 'pomodoro':
        return <Pomodoro />;
      case 'calendar':
        return <CalendarPage />;
      case 'profile':
        return <Profile userProfile={userProfile} setUserProfile={setUserProfile} />;
      default:
        return <Dashboard tasks={tasks} notes={notes} userProfile={userProfile} />;
    }
  };

  return (
    <div className={`min-h-screen font-sans overflow-x-hidden antialiased transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900 light-theme-override'
      }`}>
      {/* Background Neon Ambient Glow Orbs */}
      {darkMode && (
        <>
          <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none z-0"></div>
          <div className="fixed bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-0"></div>
        </>
      )}

      {/* Main Structural Layout Wrap */}
      <div className="relative z-10 flex">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        <div className="flex-1 lg:pl-64 min-h-screen flex flex-col">
          <Navbar
            activeTab={activeTab}
            setIsSidebarOpen={setIsSidebarOpen}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          <main className="flex-1 p-6 md:p-10 max-w-[1600px] w-full mx-auto">
            {renderActivePage()}
          </main>
        </div>
      </div>
    </div>
  );
}