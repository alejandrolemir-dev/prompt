
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
        Cinematic Prompt Writer
      </h1>
      <p className="mt-3 text-lg text-slate-400 max-w-xl mx-auto">
        Turn your scene ideas into powerful, creative prompts for AI video generators.
      </p>
    </header>
  );
};
