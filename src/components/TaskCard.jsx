import React from 'react';
import Card from './Card';
import Button from './Button';

export default function TaskCard({ task, onToggle, onDelete }) {
    const priorityColors = {
        High: "bg-red-500/10 border-red-500/30 text-red-400",
        Medium: "bg-amber-500/10 border-amber-500/30 text-amber-400",
        Low: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
    };

    return (
        <Card className="flex items-center justify-between gap-4 py-4 px-5">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => onToggle(task.id)}
                    className={`h-6 w-6 rounded-lg border flex items-center justify-center transition-all duration-200 shrink-0 ${task.completed
                            ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                            : 'border-slate-700 hover:border-cyan-500 bg-slate-950/40'
                        }`}
                >
                    {task.completed && (
                        <svg className="w-4 h-4 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    )}
                </button>

                <div className="flex flex-col gap-1 min-w-0">
                    <p className={`text-sm font-medium transition-all duration-300 break-words ${task.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                        {task.text}
                    </p>
                    <div>
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 border rounded-full ${priorityColors[task.priority]}`}>
                            {task.priority}
                        </span>
                    </div>
                </div>
            </div>

            <Button variant="danger" onClick={() => onDelete(task.id)} className="p-2 rounded-xl">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </Button>
        </Card>
    );
}