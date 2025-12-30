
import React, { useState, useCallback } from 'react';
import { VideoIdea } from './types';
import { generateVideoIdea } from './services/geminiService';
import { VeoIcon } from './components/icons';
import { IdeaForm } from './components/IdeaForm';
import { IdeaDisplay } from './components/IdeaDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [style, setStyle] = useState<string>('');
  const [videoIdea, setVideoIdea] = useState<VideoIdea | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!topic || !style) {
      setError('Please provide both a topic and a style.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setVideoIdea(null);

    try {
      const idea = await generateVideoIdea(topic, style);
      setVideoIdea(idea);
    } catch (err) {
      console.error(err);
      setError('Failed to generate video idea. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [topic, style]);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text-primary font-sans">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10">
          <div className="flex justify-center items-center gap-4 mb-4">
            <VeoIcon className="w-12 h-12 text-brand-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
              AI Video Idea Generator
            </h1>
          </div>
          <p className="text-lg text-brand-text-secondary max-w-2xl mx-auto">
            Brainstorm compelling video concepts for Google's Veo. Just describe a topic, pick a style, and let AI do the rest.
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <div className="bg-brand-surface rounded-xl shadow-2xl p-6 md:p-8 border border-brand-border">
            <IdeaForm
              topic={topic}
              setTopic={setTopic}
              style={style}
              setStyle={setStyle}
              onSubmit={handleGenerate}
              isLoading={isLoading}
            />
          </div>

          <div className="mt-10">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            {videoIdea && <IdeaDisplay idea={videoIdea} />}

            {!isLoading && !error && !videoIdea && (
              <div className="text-center p-8 bg-brand-surface rounded-xl border border-dashed border-brand-border">
                <VeoIcon className="w-16 h-16 text-brand-border mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-brand-text-secondary">Your generated idea will appear here</h3>
                <p className="text-brand-text-secondary mt-1">Fill out the form above to get started!</p>
              </div>
            )}
          </div>
        </main>

        <footer className="text-center mt-12 text-brand-text-secondary text-sm">
          <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
