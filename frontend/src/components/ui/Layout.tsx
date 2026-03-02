import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen w-full bg-base text-text-primary flex flex-col font-sans">
      <header className="w-full border-b border-white/5 bg-surface backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight">
              AI Summarizer
            </span>
          </div>
          <button className="bg-accent hover:bg-accent-hover text-text-primary px-4 py-2 rounded-md font-medium cursor-pointer">
            <a href="https://joaovitoroliveira.com.br/">Acesse meu site</a>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full">{children}</main>

      <footer className="w-full border-t border-white/5 py-8 mt-auto bg-surface/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-1 text-sm text-text-muted">
          <p>
            &copy; {new Date().getFullYear()} Desenvolvido por
            <span className="text-accent font-medium">
              {" "}
              João Vitor Oliveira
            </span>
          </p>
          <p>
            utilizando{" "}
            <span className="text-white font-medium">
              Obsidian Core Design System
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
};
