import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";
  
  const variants = {
    primary: "bg-primary hover:bg-primaryDark text-white shadow-lg shadow-emerald-500/30 focus:ring-emerald-500 border border-transparent",
    secondary: "bg-slate-800 text-white hover:bg-slate-900 focus:ring-slate-500 border border-transparent dark:bg-slate-700 dark:hover:bg-slate-600",
    outline: "bg-transparent text-gray-900 border-2 border-gray-200 hover:border-primary hover:text-primary dark:text-white dark:border-slate-700 dark:hover:border-primary dark:hover:text-primary",
    ghost: "bg-transparent text-gray-600 hover:bg-emerald-50 hover:text-primary dark:text-gray-400 dark:hover:bg-slate-800 dark:hover:text-primary"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};