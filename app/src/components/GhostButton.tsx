import React from 'react';

interface GhostButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  href?: string;
}

const GhostButton: React.FC<GhostButtonProps> = ({ children, onClick, className = '', href }) => {
  const inner = (
    <>
      <span>{children}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 8 8)"/>
      </svg>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`btn-ghost ${className}`} onClick={onClick}>
        {inner}
      </a>
    );
  }

  return (
    <button className={`btn-ghost ${className}`} onClick={onClick}>
      {inner}
    </button>
  );
};

export default GhostButton;
