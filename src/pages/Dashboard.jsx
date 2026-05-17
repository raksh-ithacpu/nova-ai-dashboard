import React from 'react';
import Card from '../components/Card';

export default function Dashboard({ tasks, notes, userProfile }) {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;

    // Calculate dynamic AI algorithmic productivity matrix metric
    const calculateScore = () => {
        if (totalTasks === 0) return 75; // baseline calibration
        return Math.round((completedTasks / totalTasks) * 40 + (userProfile.streak * 2) + 40);
    };

    const productivityScore = Math.min(calculateScore(), 100);

    const analyticsMetrics = [
        { title: "System Synergy Index", value: `${productivityScore}%`, desc: "AI-calibrated task velocity", trend: "+4.2% vs yesterday", color: "text-cyan-400" },
        { title: "Active Objectives", value: `${totalTasks - completedTasks}`, desc: "Unresolved active logs", trend: "Steady input load", color: "text-purple-400" },
        { title: "Cognitive Focus Streak", value: `${userProfile.streak} Days`, desc: "Uninterrupted core loops", trend: "Top 4% of system nodes", color: "text-emerald-400" },
        { title: "Stored Knowledge Notes", value: `${notes.length}`, desc: "Encrypted memory files", trend: "Expanded matrix structure", color: "text-blue-400" }
    ];

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Premium Ambient Banner Header */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl group">
                <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -mr-20 -mt-20"></div>
                <div className="relative z-10 max-w-xl">
                    <span className="text-[11px] uppercase tracking-widest font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                        System Identity Active
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mt-3 mb-2">
                        Welcome back, <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{userProfile.name}</span>
                    </h2>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Your synthetic productivity environment is optimized. Nova AI has computed your core operations matrix for today. Review metrics below.
                    </p>
                </div>
            </div>

            {/* Modern Grid System */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {analyticsMetrics.map((stat, index) => (
                    <Card key={index} className="relative group overflow-hidden">
                        <p className="text-xs font-semibold tracking-wider uppercase text-slate-400">{stat.title}</p>
                        <h3 className={`text-3xl font-black mt-2 mb-1 tracking-tight ${stat.color}`}>{stat.value}</h3>
                        <p className="text-xs text-slate-300 font-medium">{stat.desc}</p>
                        <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center text-[11px] text-slate-500 font-medium">
                            {stat.trend}
                        </div>
                    </Card>
                ))}
            </div>

            {/* Complex Analytical Progress Display Box */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-white tracking-wide mb-1">AI Operational Efficiency Flow</h3>
                        <p className="text-xs text-slate-400">Weekly core matrix telemetry analysis</p>
                    </div>
                    {/* Visual pseudo-chart mock via clean responsive bar components */}
                    <div className="flex items-end justify-between gap-3 h-40 mt-6 px-2">
                        {[55, 72, 64, 88, 79, 94, productivityScore].map((val, idx) => {
                            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                            const isCurrent = idx === 6;
                            return (
                                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                                    <div className="w-full relative rounded-t-lg transition-all duration-500 group" style={{ height: `${val}%` }}>
                                        <div className={`absolute inset-0 rounded-t-lg ${isCurrent ? 'bg-gradient-to-t from-blue-600 to-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]' : 'bg-slate-800 group-hover:bg-slate-700'}`}></div>
                                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 px-1 rounded border border-slate-700">{val}%</span>
                                    </div>
                                    <span className={`text-[10px] font-semibold ${isCurrent ? 'text-cyan-400' : 'text-slate-500'}`}>{days[idx]}</span>
                                </div>
                            );
                        })}
                    </div>
                </Card>

                <Card className="flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-white tracking-wide mb-1">Task Progression Ratio</h3>
                        <p className="text-xs text-slate-400">Real-time status of your processing core</p>
                    </div>
                    <div className="flex flex-col items-center justify-center my-4 relative">
                        {/* Elegant SVG Custom Circular Gauge System */}
                        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" className="stroke-slate-800" strokeWidth="8" fill="transparent" />
                            <circle cx="50" cy="50" r="40" className="stroke-cyan-400 transition-all duration-500" strokeWidth="8" fill="transparent"
                                strokeDasharray="251.2"
                                strokeDashoffset={251.2 - (251.2 * (totalTasks > 0 ? completedTasks / totalTasks : 0))}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center">
                            <span className="text-2xl font-black text-white">{totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%</span>
                            <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Resolved</span>
                        </div>
                    </div>
                    <div className="text-center text-xs font-medium text-slate-400">
                        {completedTasks} of {totalTasks} system threads logged as completed.
                    </div>
                </Card>
            </div>
        </div>
    );
}