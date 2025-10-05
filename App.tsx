
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TextInput, TextArea } from './components/Input';
import { PromptOutput } from './components/PromptOutput';
import { generateVideoPrompt } from './services/geminiService';
import { SparkleIcon, LoaderIcon } from './components/Icons';

const App: React.FC = () => {
  const [character, setCharacter] = useState('');
  const [location, setLocation] = useState('');
  const [dialogue, setDialogue] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!character || !location || !dialogue) {
      setError('Please fill in all fields to generate a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');

    try {
      const prompt = await generateVideoPrompt(character, location, dialogue);
      setGeneratedPrompt(prompt);
    } catch (e) {
      setError('Failed to generate prompt. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [character, location, dialogue]);

  const canGenerate = character && location && dialogue && !isLoading;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="mt-8 space-y-6">
          <div className="p-6 bg-slate-800/50 rounded-lg shadow-lg border border-slate-700">
            <div className="space-y-4">
              <TextInput
                id="character"
                label="Character"
                placeholder="e.g., A weary time traveler, a joyful robot"
                value={character}
                onChange={(e) => setCharacter(e.target.value)}
              />
              <TextInput
                id="location"
                label="Location"
                placeholder="e.g., A neon-lit cyberpunk city, a sun-drenched beach"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <TextArea
                id="dialogue"
                label="Dialogue Line"
                placeholder="e.g., We're not in Kansas anymore."
                value={dialogue}
                onChange={(e) => setDialogue(e.target.value)}
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className={`mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 text-lg font-semibold rounded-md transition-all
                ${canGenerate
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
            >
              {isLoading ? (
                <>
                  <LoaderIcon />
                  Generating...
                </>
              ) : (
                <>
                  <SparkleIcon />
                  Generate Prompt
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-900/50 text-red-300 border border-red-700 rounded-lg text-center">
              {error}
            </div>
          )}

          {generatedPrompt && (
            <div className="mt-8">
              <PromptOutput prompt={generatedPrompt} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
