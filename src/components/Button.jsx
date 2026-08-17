import React from "react";

const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const baseStyles = "px-4 py-2 border transition-colors duration-200 font-medium";
  const variants = {
    primary: "border-[#C778DD] text-white hover:bg-[#C778DD]/20",
    outline: "border-[#ABB2BF] text-[#ABB2BF] hover:text-white hover:border-white",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
