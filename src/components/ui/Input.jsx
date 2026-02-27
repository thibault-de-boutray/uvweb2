import React from "react";

function Input({ className = "", onChange, placeholder = "", type = "text", ...props }) {
  return (
    <input
      type={type}
      className={className}
      onChange={onChange}
      placeholder={placeholder}
      {...props}
    />
  );
}

export default Input;
