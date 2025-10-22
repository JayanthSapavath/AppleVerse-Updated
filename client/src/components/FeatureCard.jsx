import React from 'react';
import './FeatureCards.css';

/**
 * @typedef {Object} FeatureCardProps
 * @property {string} title - Main card title
 * @property {string} copy - Supporting description text
 * @property {React.ReactNode} [icon] - Optional icon component
 * @property {string} [className] - Additional CSS classes
 */

/**
 * Simplified feature card component with title and description only
 * @param {FeatureCardProps} props - Component props
 */
const FeatureCard = ({
  title,
  copy,
  icon,
  className = ''
}) => {
  return (
    <article 
      className={`fc-card ${className}`}
      role="listitem"
    >
      {icon && (
        <div className="fc-icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="fc-title">{title}</h3>
      <p className="fc-copy">{copy}</p>
    </article>
  );
};

export default FeatureCard;
