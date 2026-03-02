import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: "base" | "surface";
}

export const Section = ({
  children,
  variant = "base",
  className = "",
  ...props
}: SectionProps) => {
  const bgClass = variant === "surface" ? "bg-surface" : "bg-base";

  return (
    <section className={`w-full py-24 ${bgClass} ${className}`} {...props}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
};
