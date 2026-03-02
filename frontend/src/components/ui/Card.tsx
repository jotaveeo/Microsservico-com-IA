import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  padding?: "normal" | "large";
}

export const Card = ({
  children,
  padding = "normal",
  className = "",
  ...props
}: CardProps) => {
  const pClass = padding === "large" ? "p-8" : "p-6";

  return (
    <div
      className={`bg-surface border border-white/5 rounded-md ${pClass} shadow-none ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
