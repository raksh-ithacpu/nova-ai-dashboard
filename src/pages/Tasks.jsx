import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import TaskCard from '../components/TaskCard';

export default function Tasks({ tasks, setTasks }) {
    const [newTaskText, setNewTaskText] = useState("");
    const [priority, setPriority] = useState("Medium");

    const addTask = (e) => {
        e.preventDefault();
        if (!newTaskText.trim()) return;

        const newTask = {
            id: Date.now(),
            text: newTaskText.trim(),
            priority,
            completed: false
        };

        setTasks([newTask, ...tasks]);
        setNewTaskText("");
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const completedCount = tasks.filter(t => t.completed).length;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
            {/* Input Core Form Component */}
            <div className="lg:col-span-1">
                <Card className="sticky top-24">
                    <h3 className="text-lg font-bold text-white mb-1">Initialize Task</h3>
                    <p className="text-xs text-slate-400 mb-5">Append an objective thread directly into the tracking module.</p>

                    <form onSubmit={addTask} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description</label>
                            <input
                                type="text"
                                placeholder="Enter objective metadata..."
                                value={newTaskText}
                                onChange={(e) => setNewTaskText(e.target.value)}
                                className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all duration-200"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Priority Vector</label>
                            <div className="grid grid-cols-3 gap-2">
                                {['Low', 'Medium', 'High'].map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => setPriority(p)}
                                        className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all duration-200 ${priority === p
                                                ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400'
                                                : 'bg-slate-950/30 border-slate-800/80 text-slate-400 hover:border-slate-700'
                                            }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <Button type="submit" className="w-full py-3 mt-2">
                            Inject Thread
                        </Button>
                    </form>
                </Card>
            </div>

            {/* Main Stream Workspace List Area */}
            <div className="lg:col-span-2 space-y-6">
                <Card className="py-4 flex items-center justify-between">
                    <div>
                        <h3 className="text-base font-bold text-white">Active Operational Threads</h3>
                        <p className="text-xs text-slate-400">Total matrix items actively loaded</p>
                    </div>
                    <div className="text-right">
                        <span className="text-2xl font-black text-cyan-400">{completedCount}/{tasks.length}</span>
                        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Metrics Confirmed</p>
                    </div>
                </Card>

                <div className="space-y-3">
                    {tasks.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 text-sm border border-dashed border-slate-800 rounded-2xl">
                            No processing threads found in memory cache. Create an objective to start.
                        </div>
                    ) : (
                        tasks.map(task => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onToggle={toggleTask}
                                onDelete={deleteTask}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}