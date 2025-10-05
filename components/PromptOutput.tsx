
import React, { useState, useCallback } from 'react';
import { CopyIcon, CheckIcon } from './Icons';

interface PromptOutputProps {
  prompt: string;
}

export const PromptOutput: React.FC<PromptOutputProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [prompt]);

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 relative group">
       <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-3">Generated Prompt</h2>
      <p className="text-slate-300 font-mono text-base leading-relaxed">
        {prompt}
      </p>
      <button
        onClick={handleCopy}
        className="absolute top-4 right-4 p-2 bg-slate-700 rounded-md text-slate-400 hover:bg-slate-600 hover:text-white transition-opacity opacity-50 group-hover:opacity-100"
        aria-label="Copy prompt"
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
    </div>
  );
};
