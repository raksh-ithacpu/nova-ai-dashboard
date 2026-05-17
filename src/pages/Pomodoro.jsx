import React, { useState, useEffect, useRef } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Pomodoro() {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isRunning, setIsRunning] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        if (isRunning) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current);
                        setIsRunning(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }

        return () => clearInterval(timerRef.current);
    }, [isRunning]);

    const toggleTimer = () => setIsRunning(!isRunning);

    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(25 * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progressPercentage = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
            {/* High tech glass countdown engine visualization */}
            <div className="lg:col-span-2 flex flex-col justify-between">
                <Card className="flex flex-col items-center justify-center text-center p-10 h-full relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-slate-800">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_#22d3ee] transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
                    </div>

                    <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 mb-2">
                        {isRunning ? "CHRONO FIELD INTERCEPT ACTIVE" : "ENGINE STANDBY CALIBRATED"}
                    </span>

                    <h2 className="text-7xl md:text-8xl font-black text-white tracking-tighter tabular-nums my-4 font-mono select-none drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                        {formatTime(timeLeft)}
                    </h2>

                    <div className="flex items-center gap-4 mt-4 w-full max-w-xs">
                        <Button onClick={toggleTimer} className="flex-1 py-3 font-bold text-sm">
                            {isRunning ? "PAUSE QUANTUM" : "START VECTOR"}
                        </Button>
                        <Button variant="secondary" onClick={resetTimer} className="py-3 px-5">
                            Reset
                        </Button>
                    </div>
                </Card>
            </div>

            {/* Auxiliary telemetry timeline tracker statistics column */}
            <div className="lg:col-span-1">
                <Card className="h-full flex flex-col justify-between">
                    <div>
                        <h3 className="text-base font-bold text-white mb-1">Weekly Chrono Allocations</h3>
                        <p className="text-xs text-slate-400">Recorded temporal focus maps</p>
                    </div>

                    <div className="space-y-4 my-6">
                        {[
                            { label: "Deep Engineering Work", status: "8.4 Hrs logged", ratio: "w-4/5", accent: "bg-cyan-400" },
                            { label: "Architecture Optimization", status: "4.1 Hrs logged", ratio: "w-2/5", accent: "bg-purple-400" },
                            { label: "Synthetic Matrix Research", status: "2.8 Hrs logged", ratio: "w-1/4", accent: "bg-blue-400" }
                        ].map((item, idx) => (
                            <div key={idx} className="space-y-1.5">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-300">{item.label}</span>
                                    <span className="font-bold text-slate-500">{item.status}</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-950/60 rounded-full overflow-hidden border border-slate-900">
                                    <div className={`h-full rounded-full ${item.accent} ${item.ratio}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-slate-950/50 rounded-xl p-3 border border-slate-900 text-[11px] text-slate-400 leading-relaxed">
                        💡 **Telemetry Insight:** High focus bursts detected between 09:00 and 11:30 system server cycle standard time. Keep matching schedules.
                    </div>
                </Card>
            </div>
        </div>
    );
}