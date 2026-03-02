import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  fullWidth?: boolean;
}

export const Button = ({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-md transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-base disabled:opacity-50 disabled:cursor-not-allowed";

  const widthClass = fullWidth ? "w-full" : "";
  const paddingClass = "px-6 py-3";

  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover active:scale-[0.98]",
    secondary:
      "bg-surface text-text-primary hover:bg-elevated border border-white/5 active:scale-[0.98]",
    outline:
      "bg-transparent text-text-primary border border-white/10 hover:border-white/20 hover:bg-white/5 active:scale-[0.98]",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${widthClass} ${paddingClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
