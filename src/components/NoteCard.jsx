import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';

export default function NoteCard({ note, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    const handleSave = () => {
        onUpdate(note.id, title, content);
        setIsEditing(false);
    };

    return (
        <Card className="flex flex-col justify-between h-56 group relative overflow-hidden">
            {/* Decorative ambient background line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 to-purple-500 opacity-40 group-hover:opacity-100 transition-opacity duration-300"></div>

            {isEditing ? (
                <div className="flex flex-col gap-2 flex-1">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="bg-slate-950/60 border border-slate-800 rounded-lg px-2.5 py-1 text-sm font-bold text-white focus:outline-none focus:border-cyan-500"
                    />
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="bg-slate-950/60 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-300 flex-1 resize-none focus:outline-none focus:border-cyan-500"
                    />
                </div>
            ) : (
                <div className="overflow-y-auto flex-1 pr-1 custom-scrollbar">
                    <h4 className="font-bold text-slate-100 text-base mb-1 tracking-wide">{note.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-wrap">{note.content}</p>
                </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center justify-between">
                <span className="text-[10px] font-medium text-slate-500 tracking-wider">{note.date}</span>
                <div className="flex items-center gap-1.5">
                    {isEditing ? (
                        <Button onClick={handleSave} className="py-1 px-3 text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 shadow-none">
                            Save
                        </Button>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="p-1.5 text-slate-400 hover:text-cyan-400 rounded-lg hover:bg-slate-900 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                        </button>
                    )}
                    <button
                        onClick={() => onDelete(note.id)}
                        className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-900 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </Card>
    );
}