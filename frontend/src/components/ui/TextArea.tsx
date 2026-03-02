import React from "react";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        {label && (
          <label className="text-sm font-medium text-text-secondary">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full min-h-[160px] bg-base border rounded-md p-4 text-text-primary 
            placeholder:text-text-muted resize-y transition-colors duration-150
            focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent
            ${error ? "border-accent" : "border-white/10 hover:border-white/20"}
            ${className}
          `}
          {...props}
        />
        {error && <span className="text-sm text-accent">{error}</span>}
      </div>
    );
  },
);

TextArea.displayName = "TextArea";
