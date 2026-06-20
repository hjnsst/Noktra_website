import React from 'react';

interface SectionLabelProps {
  eyebrow: string;
  title: string;
  centered?: boolean;
  className?: string;
}

const SectionLabel: React.FC<SectionLabelProps> = ({ eyebrow, title, centered = false, className = '' }) => {
  return (
    <div className={centered ? 'text-center' : '' + ' ' + className}>
      <p className="section-label-eyebrow">{eyebrow}</p>
      <h3 className="section-label-title">{title}</h3>
    </div>
  );
};

export default SectionLabel;
