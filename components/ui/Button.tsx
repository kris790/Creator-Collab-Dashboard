import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'default' | 'sm';
  className?: string;
  isLoading?: boolean;
}

const SpinnerIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
);

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', size = 'default', className = '', isLoading = false, ...props }) => {
  const baseClasses = 'rounded-md font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2';

  const variantClasses = {
    primary: 'bg-brand-primary text-white hover:bg-indigo-500 focus:ring-brand-primary',
    secondary: 'bg-surface-light text-text-primary hover:bg-border focus:ring-border',
    ghost: 'bg-transparent text-text-primary hover:bg-surface focus:ring-border',
  };

  const sizeClasses = {
      default: 'px-4 py-2',
      sm: 'px-3 py-1.5 text-xs',
  }

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`} disabled={props.disabled || isLoading} {...props}>
      {isLoading ? (
        <>
            <SpinnerIcon className="animate-spin h-4 w-4" />
            Processing...
        </>
      ) : children}
    </button>
  );
};