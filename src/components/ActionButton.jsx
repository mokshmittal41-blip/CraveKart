import React from 'react';

export default function ActionButton({ children, variant = 'primary', className = '', ...rest }) {
  const buttonClass = `btn btn-${variant} ${className}`.trim();

  return (
    <button className={buttonClass} {...rest}>
      {children}
    </button>
  );
}
