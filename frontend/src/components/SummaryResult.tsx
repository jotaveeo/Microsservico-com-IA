import React from "react";
import { Card } from "./ui/Card";

interface SummaryResultProps {
  summary: string;
  meta?: {
    maxSentences: number;
    model: string;
    characters: number;
  };
}

export const SummaryResult = ({ summary, meta }: SummaryResultProps) => {
  if (!summary) return null;

  return (
    <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-350 ease-[cubic-bezier(0.4,0,0.2,1)]">
      <h3 className="text-lg font-medium text-text-primary">
        Resultado Gerado
      </h3>
      <Card
        padding="large"
        className="bg-elevated relative overflow-hidden group"
      >
        {/* Subtle accent line matching 'energia controlada' prompt directive */}
        <div className="absolute top-0 left-0 w-1 h-full bg-accent opacity-50 group-hover:opacity-100 transition-opacity duration-350" />

        <p className="text-text-secondary leading-relaxed pl-2 whitespace-pre-wrap">
          {summary}
        </p>

        {meta && (
          <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap gap-4 text-xs font-mono text-text-muted">
            <span className="bg-base px-2 py-1 rounded-sm border border-white/5">
              MODEL: {meta.model}
            </span>
            <span className="bg-base px-2 py-1 rounded-sm border border-white/5">
              CHARS: {meta.characters}
            </span>
            <span className="bg-base px-2 py-1 rounded-sm border border-white/5">
              SENTENCES: {meta.maxSentences}
            </span>
          </div>
        )}
      </Card>
    </div>
  );
};
