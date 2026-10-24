import React from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  ariaLabel?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  href,
  target,
  rel,
  type = "button",
  onClick,
  ariaLabel,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 will-change-transform transition-[transform,box-shadow,background-color,border-color,color,opacity] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]";

  const variants = {
    primary:
      "bg-primary text-primary-foreground hover:opacity-95 hover:shadow-md focus:ring-primary",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-sm focus:ring-secondary",
    outline:
      "border-2 border-border text-foreground hover:bg-accent hover:shadow-sm focus:ring-accent",
    ghost: "text-foreground hover:bg-accent/50 focus:ring-accent",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
