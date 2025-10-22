import React from 'react';
import FeatureCard from './FeatureCard';
import './FeatureCards.css';

/**
 * @typedef {Object} FeatureData
 * @property {string} id - Unique identifier
 * @property {string} title - Card title
 * @property {string} copy - Description text
 * @property {React.ReactNode} [icon] - Optional icon
 */

/**
 * Grid component that renders premium feature cards
 * @param {Object} props - Component props
 * @param {FeatureData[]} [props.features] - Array of feature data
 * @param {string} [props.className] - Additional CSS classes
 */
const FeatureGrid = ({ 
  features = [], 
  className = '' 
}) => {
  // Default features data if none provided
  const defaultFeatures = [
    {
      id: 'advanced-search',
      title: 'Advanced Search',
      copy: 'Intelligent discovery engine with multi-dimensional filtering, semantic search, and real-time results across our comprehensive database.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path 
            d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    {
      id: 'ai-recommendations',
      title: 'AI Recommendations',
      copy: 'Machine learning algorithms analyze your preferences, growing conditions, and taste profiles to suggest perfect apple varieties.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path 
            d="M9.5 2A2.5 2.5 0 0 1 12 4.5V5H14.5A2.5 2.5 0 0 1 17 7.5V9.5A2.5 2.5 0 0 1 14.5 12H12V14.5A2.5 2.5 0 0 1 9.5 17H7.5A2.5 2.5 0 0 1 5 14.5V12H2.5A2.5 2.5 0 0 1 0 9.5V7.5A2.5 2.5 0 0 1 2.5 5H5V4.5A2.5 2.5 0 0 1 7.5 2H9.5Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    {
      id: 'global-collection',
      title: 'Global Collection',
      copy: 'Comprehensive database spanning six continents, featuring heritage varieties, modern cultivars, and rare specimens from leading research institutions.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path 
            d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V9M19 9H14V4H19V9Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    {
      id: 'community',
      title: 'Community',
      copy: 'Connect with researchers, growers, and enthusiasts worldwide. Share knowledge, collaborate on projects, and access exclusive content.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path 
            d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7ZM23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45768C17.623 10.1593 16.8604 10.6597 16 10.88" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      )
    }
  ];

  const featuresToRender = features.length > 0 ? features : defaultFeatures;

  return (
    <section 
      className={`fc-section ${className}`}
      aria-labelledby="fc-heading"
      role="list"
    >
      {featuresToRender.map((feature) => (
        <FeatureCard
          key={feature.id}
          title={feature.title}
          copy={feature.copy}
          icon={feature.icon}
        />
      ))}
    </section>
  );
};

export default FeatureGrid;
