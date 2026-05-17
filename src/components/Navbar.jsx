import React from 'react';

export default function Navbar({ activeTab, setIsSidebarOpen, darkMode, setDarkMode }) {
    const formatTitle = (id) => {
        if (id === 'calendar') return 'Calendar Core';
        if (id === 'pomodoro') return 'Pomodoro Engine';
        return id.charAt(0).toUpperCase() + id.slice(1) + ' Hub';
    };

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-900/60 bg-slate-950/40 backdrop-blur-md px-6 lg:px-10">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="rounded-xl p-2 bg-slate-900 border border-slate-800 text-slate-300 lg:hidden hover:text-white"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <h2 className="text-xl font-bold tracking-tight text-white lg:text-2xl">{formatTitle(activeTab)}</h2>
            </div>

            <div className="flex items-center gap-4">
                {/* Theme Controller */}
                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
                >
                    {darkMode ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                    )}
                </button>

                {/* Small Profile Snapshot */}
                <div className="flex items-center gap-3 border-l border-slate-800 pl-4">
                    <div className="hidden text-right md:block">
                        <p className="text-sm font-semibold text-slate-200">Alex Vance</p>
                        <p className="text-xs text-cyan-400 font-medium">AI Architect</p>
                    </div>
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[2px]">
                        <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-xs font-bold text-slate-200">AV</div>
                    </div>
                </div>
            </div>
        </header>
    );
}