import React from 'react';
import './Stories.css';

/**
 * @typedef {Object} StoryItem
 * @property {string} emoji - Emoji for the story
 * @property {string} title - Story title
 * @property {string} copy - Story description
 */

/**
 * Stories section component with vibrant gradient cards
 * @param {Object} props - Component props
 * @param {StoryItem[]} [props.items] - Array of story items
 * @param {string} [props.className] - Additional CSS classes
 */
const StoriesRow = ({ 
  items = [], 
  className = '' 
}) => {
  // Default stories data if none provided
  const defaultStories = [
    {
      emoji: '🍎',
      title: 'Heritage Varieties',
      copy: 'Ancient apples still growing today'
    },
    {
      emoji: '🌱',
      title: 'Modern Breeding',
      copy: 'Latest innovations in apple science'
    },
    {
      emoji: '🌍',
      title: 'Global Origins',
      copy: 'Apples from every continent'
    },
    {
      emoji: '🧪',
      title: 'Research Labs',
      copy: 'Behind the scenes discoveries'
    }
  ];

  const storiesToRender = items.length > 0 ? items : defaultStories;

  return (
    <section 
      className={`stories-wrap ${className}`}
      aria-labelledby="stories-heading"
    >
      <div className="stories-hero">
        <h2 id="stories-heading">Apple Stories in Motion</h2>
      </div>
      <div 
        className="stories-grid"
        role="list"
        aria-label="Apple stories"
      >
        {storiesToRender.map((story, index) => (
          <article 
            key={`${story.title}-${index}`} 
            className="story-card" 
            role="listitem"
          >
            <h3 className="story-title">
              {story.emoji} {story.title}
            </h3>
            <p className="story-copy">{story.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default StoriesRow;






