import React from 'react';

export default function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-cyan-500/30 transition-all duration-300 ${className}`}>
            {children}
        </div>
    );
}