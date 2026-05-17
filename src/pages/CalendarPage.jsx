import React from 'react';
import Card from '../components/Card';

export default function CalendarPage() {
    // Static timeline generator simulating a premium dashboard calendar layout
    const totalDays = 31;
    const initialOffset = 4; // Start month on Friday for perfect alignment matrix layout

    const currentDay = 17; // Synchronized current simulated active standard framework day

    const calendarDaysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
    const emptyGridBuffers = Array.from({ length: initialOffset }, (_, i) => i);

    const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    return (
        <div className="space-y-6 animate-fadeIn">
            <Card className="py-4 flex items-center justify-between">
                <div>
                    <h3 className="text-base font-bold text-white">Temporal Calendar Framework</h3>
                    <p className="text-xs text-slate-400">Simulated system timeline scheduler interface</p>
                </div>
                <div className="px-4 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-sm font-bold text-cyan-400">
                    May 2026
                </div>
            </Card>

            <Card className="p-4 md:p-6 overflow-x-auto">
                <div className="min-w-[600px]">
                    {/* Calendar Day Titles Header Layout */}
                    <div className="grid grid-cols-7 text-center mb-4 border-b border-slate-900 pb-3">
                        {daysOfWeek.map((day, i) => (
                            <span key={i} className="text-xs uppercase font-bold tracking-widest text-slate-500">
                                {day}
                            </span>
                        ))}
                    </div>

                    {/* Dynamic Grid Matrix Display Elements */}
                    <div className="grid grid-cols-7 gap-2.5">
                        {emptyGridBuffers.map((_, idx) => (
                            <div key={`empty-${idx}`} className="h-20 bg-slate-950/10 rounded-xl border border-transparent"></div>
                        ))}

                        {calendarDaysArray.map((day) => {
                            const isToday = day === currentDay;
                            return (
                                <div
                                    key={day}
                                    className={`h-20 p-2.5 rounded-xl border transition-all duration-200 flex flex-col justify-between group relative ${isToday
                                            ? 'bg-gradient-to-br from-slate-900 to-indigo-950 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                                            : 'bg-slate-950/30 border-slate-900 hover:border-slate-800 text-slate-400 hover:bg-slate-900/30'
                                        }`}
                                >
                                    <span className={`text-xs font-bold ${isToday ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'}`}>
                                        {day}
                                    </span>

                                    {/* Embedded high tech visual micro task nodes inside calendar blocks */}
                                    {day === 17 && (
                                        <span className="w-full truncate text-[9px] bg-cyan-400 text-slate-950 rounded px-1 font-bold shadow-[0_0_5px_rgba(34,211,238,0.4)] animate-pulse">
                                            Nova Active UI Launch
                                        </span>
                                    )}
                                    {day === 22 && (
                                        <span className="w-full truncate text-[9px] bg-purple-500/20 border border-purple-500/30 text-purple-400 rounded px-1 font-semibold">
                                            Sprint Metrics Due
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Card>
        </div>
    );
}