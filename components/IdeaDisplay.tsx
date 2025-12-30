
import React, { useState } from 'react';
import { VideoIdea, Scene } from '../types';
// Fixed missing import for SparklesIcon
import { ClipboardIcon, CheckIcon, FilmIcon, MicIcon, SparklesIcon } from './icons';

interface IdeaDisplayProps {
  idea: VideoIdea;
}

const SceneCard: React.FC<{ scene: Scene }> = ({ scene }) => (
  <div className="bg-brand-surface border border-brand-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
    <div className="flex items-center mb-4">
      <div className="bg-brand-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm mr-3 shadow-sm">
        {scene.sceneNumber}
      </div>
      <h4 className="font-bold text-lg text-brand-text-primary">Scene {scene.sceneNumber}</h4>
    </div>
    <div className="space-y-4 pl-4 border-l-2 border-brand-border ml-4">
        <div className="flex items-start gap-4">
            <div className="bg-brand-secondary/10 p-2 rounded-lg flex-shrink-0">
                <FilmIcon className="w-5 h-5 text-brand-secondary"/>
            </div>
            <p className="text-brand-text-secondary leading-relaxed">{scene.visuals}</p>
        </div>
        {scene.narration && (
            <div className="flex items-start gap-4">
                <div className="bg-brand-primary/10 p-2 rounded-lg flex-shrink-0">
                    <MicIcon className="w-5 h-5 text-brand-primary"/>
                </div>
                <p className="text-brand-text-secondary italic font-medium">"{scene.narration}"</p>
            </div>
        )}
    </div>
  </div>
);

export const IdeaDisplay: React.FC<IdeaDisplayProps> = ({ idea }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(idea.veoPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-10 animate-fade-in pb-12">
      <div className="text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text-primary tracking-tight">{idea.title}</h2>
        <div className="h-1.5 w-20 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full mt-4 mx-auto md:mx-0"></div>
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-8 border border-brand-border shadow-xl">
        <h3 className="text-xl font-bold text-brand-text-primary mb-4 flex items-center gap-2">
          <SparklesIcon className="w-6 h-6 text-brand-primary" />
          Veo Master Prompt
        </h3>
        <div className="relative bg-slate-50 rounded-xl p-5 border border-brand-border">
          <p className="text-brand-text-secondary font-mono text-sm md:text-base leading-relaxed pr-12">{idea.veoPrompt}</p>
          <button
            onClick={handleCopy}
            className="absolute top-4 right-4 p-2.5 rounded-lg bg-white border border-brand-border hover:border-brand-primary hover:text-brand-primary shadow-sm transition-all text-brand-text-secondary"
            aria-label="Copy prompt"
          >
            {copied ? <CheckIcon className="w-5 h-5 text-green-600" /> : <ClipboardIcon className="w-5 h-5" />}
          </button>
        </div>
        <p className="mt-4 text-xs text-brand-text-secondary uppercase tracking-widest font-bold">Paste this into Google Veo</p>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-brand-text-primary mb-6">Visual Storyboard</h3>
        <div className="grid gap-6">
          {idea.scenes.map((scene) => (
            <SceneCard key={scene.sceneNumber} scene={scene} />
          ))}
        </div>
      </div>
    </div>
  );
};
