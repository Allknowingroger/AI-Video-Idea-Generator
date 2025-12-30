
import React from 'react';
import { SparklesIcon } from './icons';

interface IdeaFormProps {
  topic: string;
  setTopic: (topic: string) => void;
  style: string;
  setStyle: (style: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const IdeaForm: React.FC<IdeaFormProps> = ({ topic, setTopic, style, setStyle, onSubmit, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="topic" className="block text-sm font-semibold text-brand-text-primary mb-2">
            1. Explain a topic
          </label>
          <textarea
            id="topic"
            rows={4}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., The life cycle of a star"
            className="w-full bg-white border border-brand-border rounded-lg p-3 text-brand-text-primary placeholder-slate-400 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:outline-none transition duration-200 shadow-sm"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="style" className="block text-sm font-semibold text-brand-text-primary mb-2">
            2. Pick a style
          </label>
          <textarea
            id="style"
            rows={4}
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            placeholder="e.g., Cinematic, hyperrealistic, 8K, inspired by David Attenborough documentaries"
            className="w-full bg-white border border-brand-border rounded-lg p-3 text-brand-text-primary placeholder-slate-400 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:outline-none transition duration-200 shadow-sm"
            disabled={isLoading}
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading || !topic || !style}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-brand-primary/25 transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Thinking...
            </span>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              Generate Idea
            </>
          )}
        </button>
      </div>
    </form>
  );
};
