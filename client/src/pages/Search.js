import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import "../styles/Search.css";

const Search = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Mock search results
  const mockResults = [
    {
      id: 1,
      name: "Red Delicious",
      accession: "MAL0100",
      origin: "United States",
      description: "Classic red apple with sweet, mild flavor",
      image: "🍎"
    },
    {
      id: 2,
      name: "Granny Smith",
      accession: "MAL0101", 
      origin: "Australia",
      description: "Crisp, tart green apple perfect for baking",
      image: "🍏"
    },
    {
      id: 3,
      name: "Golden Delicious",
      accession: "MAL0102",
      origin: "United States", 
      description: "Sweet, mellow yellow apple with thin skin",
      image: "🍎"
    },
    {
      id: 4,
      name: "Honeycrisp",
      accession: "MAL0103",
      origin: "United States",
      description: "Extra crisp and juicy with balanced sweet-tart flavor",
      image: "🍎"
    },
    {
      id: 5,
      name: "Fuji",
      accession: "MAL0104",
      origin: "Japan",
      description: "Very sweet apple with dense, crisp flesh",
      image: "🍎"
    },
    {
      id: 6,
      name: "Gala",
      accession: "MAL0105",
      origin: "New Zealand",
      description: "Mild, sweet flavor with a crisp texture",
      image: "🍎"
    }
  ];

  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      setSearchQuery(query);
      performSearch(query);
    }
  }, [searchParams]);

  const performSearch = async (query) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const filteredResults = mockResults.filter(apple =>
        apple.name.toLowerCase().includes(query.toLowerCase()) ||
        apple.origin.toLowerCase().includes(query.toLowerCase()) ||
        apple.description.toLowerCase().includes(query.toLowerCase())
      );
      
      setSearchResults(filteredResults);
      setIsLoading(false);
    }, 500);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      performSearch(searchQuery.trim());
    }
  };

  return (
    <div className="search-container">
      <div className="search-header">
        <div className="container">
          <h1 className="search-title">Search Results</h1>
          <p className="search-subtitle">
            {searchParams.get('q') ? `Results for "${searchParams.get('q')}"` : "Search for apple varieties"}
          </p>
          
          <form onSubmit={handleSearchSubmit} className="search-form">
            <div className="search-input-container">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apples, varieties, origins..."
                className="search-input"
              />
              <button type="submit" className="search-submit-button">
                <span className="search-icon">🔍</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="search-content">
        <div className="container">
          {isLoading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Searching...</p>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="search-results">
              <div className="results-header">
                <h2>{searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found</h2>
              </div>
              
              <div className="results-grid">
                {searchResults.map((apple) => (
                  <div key={apple.id} className="result-card">
                    <div className="result-image">
                      {apple.image}
                    </div>
                    <div className="result-content">
                      <h3 className="result-name">{apple.name}</h3>
                      <p className="result-accession">Accession: {apple.accession}</p>
                      <p className="result-origin">Origin: {apple.origin}</p>
                      <p className="result-description">{apple.description}</p>
                      <button 
                        className="view-details-button"
                        onClick={() => navigate(`/data-view`)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : searchParams.get('q') ? (
            <div className="no-results">
              <div className="no-results-icon">🍏</div>
              <h2>No results found</h2>
              <p>We couldn't find any apples matching "{searchParams.get('q')}"</p>
              <p>Try searching for a different variety or check the spelling.</p>
            </div>
          ) : (
            <div className="search-prompt">
              <div className="search-prompt-icon">🔍</div>
              <h2>Start Your Search</h2>
              <p>Enter an apple variety, origin country, or characteristic to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
