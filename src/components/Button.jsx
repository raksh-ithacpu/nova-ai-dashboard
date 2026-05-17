import React from 'react';

export default function Button({ children, onClick, variant = "primary", className = "" }) {
    const baseStyle = "px-4 py-2 rounded-xl font-medium tracking-wide transition-all duration-300 focus:outline-none dynamic-hover active:scale-95";

    const variants = {
        primary: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:brightness-110",
        secondary: "bg-slate-800/80 border border-slate-700 text-slate-200 hover:bg-slate-700/80 hover:border-slate-500",
        danger: "bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30"
    };

    return (
        <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
            {children}
        </button>
    );
}