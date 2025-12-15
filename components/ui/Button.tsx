import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-8 py-3 font-medium transition-all duration-300 ease-in-out text-sm tracking-wide uppercase";
  
  const variants = {
    primary: "bg-gold-600 text-white hover:bg-gold-700 shadow-md",
    outline: "border-2 border-gold-600 text-gold-600 hover:bg-gold-600 hover:text-white",
    white: "bg-white text-navy-900 hover:bg-gray-100 shadow-md"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;