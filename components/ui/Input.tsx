
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  className?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, className = '', ...props }) => {
  return (
    <div>
      {label && <label htmlFor={id} className="block text-sm font-medium text-text-secondary mb-1">{label}</label>}
      <input
        id={id}
        className={`w-full bg-background border border-border rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition ${className}`}
        {...props}
      />
    </div>
  );
};
