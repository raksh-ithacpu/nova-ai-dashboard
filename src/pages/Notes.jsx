import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import NoteCard from '../components/NoteCard';

export default function Notes({ notes, setNotes }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [newTitle, setNewTitle] = useState("");
    const [newContent, setNewContent] = useState("");

    const addNote = (e) => {
        e.preventDefault();
        if (!newTitle.trim() || !newContent.trim()) return;

        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        const dateStr = new Date().toLocaleDateString('en-US', options);

        const freshNote = {
            id: Date.now(),
            title: newTitle.trim(),
            content: newContent.trim(),
            date: dateStr
        };

        setNotes([freshNote, ...notes]);
        setNewTitle("");
        setNewContent("");
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    const updateNote = (id, updatedTitle, updatedContent) => {
        setNotes(notes.map(n => n.id === id ? { ...n, title: updatedTitle, content: updatedContent } : n));
    };

    const filteredNotes = notes.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Search Filter Strip Layout */}
            <Card className="py-4 flex flex-col md:flex-row items-center gap-4 justify-between">
                <div className="w-full md:max-w-md relative">
                    <input
                        type="text"
                        placeholder="Query encrypted knowledge nodes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all duration-200"
                    />
                    <svg className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <div className="text-xs text-slate-400 font-medium">
                    Found <span className="text-cyan-400 font-bold">{filteredNotes.length}</span> verified memory nodes.
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Creator Component Block */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <h3 className="text-lg font-bold text-white mb-1">Synthesize Note Log</h3>
                        <p className="text-xs text-slate-400 mb-5">Convert knowledge constructs into localized storage arrays.</p>

                        <form onSubmit={addNote} className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Node Header Title..."
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all duration-200"
                                />
                            </div>
                            <div>
                                <textarea
                                    placeholder="Compile core data content strings..."
                                    rows="5"
                                    value={newContent}
                                    onChange={(e) => setNewContent(e.target.value)}
                                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all duration-200 resize-none"
                                />
                            </div>
                            <Button type="submit" className="w-full py-2.5">
                                Commit Note To Grid
                            </Button>
                        </form>
                    </Card>
                </div>

                {/* Matrix Memory Display Loop */}
                <div className="lg:col-span-2">
                    {filteredNotes.length === 0 ? (
                        <div className="text-center py-24 text-slate-500 text-sm border border-dashed border-slate-800 rounded-2xl">
                            No matching knowledge indices captured in active query scope.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {filteredNotes.map(note => (
                                <NoteCard
                                    key={note.id}
                                    note={note}
                                    onDelete={deleteNote}
                                    onUpdate={updateNote}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}