import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Profile({ userProfile, setUserProfile }) {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(userProfile.name);
    const [role, setRole] = useState(userProfile.role);

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        setUserProfile({
            ...userProfile,
            name: name.trim(),
            role: role.trim()
        });
        setIsEditing(false);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
            {/* Profile identity modification card component */}
            <div className="lg:col-span-1">
                <Card className="text-center relative overflow-hidden flex flex-col items-center p-8">
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-600/20 via-cyan-500/20 to-purple-600/20 pointer-events-none"></div>

                    <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 p-[2px] mt-6 mb-4 relative z-10 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                        <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-xl font-black text-white">
                            AV
                        </div>
                    </div>

                    {isEditing ? (
                        <form onSubmit={handleUpdateProfile} className="w-full space-y-3.5 mt-2">
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl px-3 py-2 text-center text-sm text-slate-100 focus:outline-none"
                            />
                            <input
                                type="text"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl px-3 py-2 text-center text-xs text-slate-400 focus:outline-none"
                            />
                            <div className="flex gap-2">
                                <Button type="submit" className="flex-1 py-1.5 text-xs">Commit Changes</Button>
                                <Button variant="secondary" onClick={() => setIsEditing(false)} className="py-1.5 text-xs">Cancel</Button>
                            </div>
                        </form>
                    ) : (
                        <>
                            <h3 className="text-xl font-black text-white tracking-wide">{userProfile.name}</h3>
                            <p className="text-xs text-cyan-400 font-semibold mt-1 mb-4">{userProfile.role}</p>
                            <Button variant="secondary" onClick={() => setIsEditing(true)} className="text-xs py-1.5 px-4">
                                Modify Identity Profile
                            </Button>
                        </>
                    )}

                    <div className="w-full grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-900/80">
                        <div className="bg-slate-950/40 rounded-xl p-3 border border-slate-900/60">
                            <span className="block text-xl font-black text-emerald-400">{userProfile.streak} Days</span>
                            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Active Run</span>
                        </div>
                        <div className="bg-slate-950/40 rounded-xl p-3 border border-slate-900/60">
                            <span className="block text-xl font-black text-cyan-400">Tier Lvl 4</span>
                            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">User Status</span>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Skills tracking engine display panel items layout block */}
            <div className="lg:col-span-2">
                <Card className="h-full flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-white mb-1">Operational Competency Array</h3>
                        <p className="text-xs text-slate-400 mb-6">Real-time performance distribution analysis index matrices</p>
                    </div>

                    <div className="space-y-6 flex-1">
                        {userProfile.skills.map((skill, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-bold text-slate-200 tracking-wide">{skill.name}</span>
                                    <span className="text-xs font-black text-cyan-400">{skill.level}% Peak Efficiency</span>
                                </div>
                                <div className="h-3 w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-900 p-[2px]">
                                    <div
                                        className="h-full rounded-lg bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 shadow-[0_0_10px_rgba(34,211,238,0.3)] transition-all duration-1000"
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-4 border-t border-slate-900/80 text-xs text-slate-400 leading-relaxed">
                        ℹ️ **Systems Matrix Configuration Log:** Data streams are dynamically weighed using composite processing speed statistics collected from calendar objective allocations and task tracker components.
                    </div>
                </Card>
            </div>
        </div>
    );
}