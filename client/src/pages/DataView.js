import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import RobustImage from "../components/RobustImage";
import "../styles/Products.css";
import { FixedSizeList as List } from "react-window";
import "client/src/styles/DataView.css";
import AppleImageSlider from "../components/AppleImageSlider";
import "../styles/AppleImageSlider.css";



export default function DataView() {
  const [apples, setApples] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("table"); // "table" or "picture"
  const navigate = useNavigate();

  // Single state object for all advanced filters
  const [filters, setFilters] = useState({
    acno: "",
    accession: "",
    originCountry: "",
    originProvince: "",
    originCity: "",
    ePedigree: "",
    eGenus: "",
    eSpecies: "",
  });

  // ML recommendation state
  const [recommendations, setRecommendations] = useState(null);
  const [imagesMap, setImagesMap] = useState(null);  // <-- NEW LINE


  // Fetch apples on mount
  useEffect(() => {
    axios
      .get("http://localhost:5001/apples")
      .then((response) => {
        setApples(response.data);
      })
      .catch((error) => console.error("Error fetching apples:", error));
  }, []);

  // Load accession → image mapping once
useEffect(() => {
  axios
    .get("http://localhost:5001/api/images-map")
    .then((res) => setImagesMap(res.data))
    .catch((err) => {
      console.error("Failed to load images map:", err);
      setImagesMap({});
    });
}, []);


  // Helper: Get unique, sorted values for a given field
  const getUniqueValues = (arr, field) => {
    const setVals = new Set();
    arr.forEach((item) => {
      const val = String(item[field] || "").trim();
      if (val) setVals.add(val);
    });
    return Array.from(setVals).sort();
  };

  // Normalize values for consistent comparisons
  const norm = (v) => String(v || "").trim();

  // Filtering logic: Basic text search + advanced exact-match filters
  const filteredApples = useMemo(() => {
    const lowerSearch = searchTerm.toLowerCase();

    return apples.filter((apple) => {
      // Basic text search across all fields
      const searchMatch = Object.keys(apple).some((key) =>
        String(apple[key] || "").toLowerCase().includes(lowerSearch)
      );
      if (!searchMatch) return false;

      // Advanced dropdown filters (exact match, normalized)
      if (filters.acno && norm(apple.acno) !== filters.acno) return false;
      if (filters.accession && norm(apple["ACCESSION"]) !== filters.accession) return false;
      if (filters.originCountry && norm(apple["E Origin Country"]) !== filters.originCountry) return false;
      if (filters.originProvince && norm(apple["E Origin Province"]) !== filters.originProvince) return false;
      if (filters.originCity && norm(apple["E Origin City"]) !== filters.originCity) return false;
      if (filters.ePedigree && norm(apple["E pedigree"]) !== filters.ePedigree) return false;
      if (filters.eGenus && norm(apple["E GENUS"]) !== filters.eGenus) return false;
      if (filters.eSpecies && norm(apple["E SPECIES"]) !== filters.eSpecies) return false;

      return true;
    });
  }, [apples, searchTerm, filters]);

  // Build option lists from the whole dataset so they don't collapse when filters narrow to 0
  const acnoOptions = useMemo(() => getUniqueValues(apples, "acno"), [apples]);
  const accessionOptions = useMemo(() => getUniqueValues(apples, "ACCESSION"), [apples]);
  const originCountryOptions = useMemo(() => getUniqueValues(apples, "E Origin Country"), [apples]);
  const originProvinceOptions = useMemo(() => getUniqueValues(apples, "E Origin Province"), [apples]);
  const originCityOptions = useMemo(() => getUniqueValues(apples, "E Origin City"), [apples]);
  const ePedigreeOptions = useMemo(() => getUniqueValues(apples, "E pedigree"), [apples]);
  const eGenusOptions = useMemo(() => getUniqueValues(apples, "E GENUS"), [apples]);
  const eSpeciesOptions = useMemo(() => getUniqueValues(apples, "E SPECIES"), [apples]);

  const filterOptions = {
    acnoOptions,
    accessionOptions,
    originCountryOptions,
    originProvinceOptions,
    originCityOptions,
    ePedigreeOptions,
    eGenusOptions,
    eSpeciesOptions,
  };

  const handleReset = () => {
    setFilters({
      acno: "",
      accession: "",
      originCountry: "",
      originProvince: "",
      originCity: "",
      ePedigree: "",
      eGenus: "",
      eSpecies: "",
    });
  };

  // Fetch ML recommendations with debouncing (if searchTerm has at least 3 characters)
  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed.length < 3) {
      setRecommendations(null);
      return;
    }
    const debounceTimer = setTimeout(() => {
      axios
        .get("http://localhost:5001/recommend", { params: { query: trimmed } })
        .then((res) => setRecommendations(res.data))
        .catch((err) => {
          console.error("Error fetching recommendations:", err);
          setRecommendations(null);
        });
    }, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchTerm]);

  // Exclude ML recommendation results from normal search to avoid duplicates
  const mlMainId =
    recommendations && recommendations["Main Result"]
      ? recommendations["Main Result"]._id
      : null;
  const mlSimilarIds =
    recommendations && recommendations["Similar Results"]
      ? recommendations["Similar Results"].map((item) => item._id)
      : [];
  const remainingResults = filteredApples.filter((apple) => {
    if (mlMainId && apple._id === mlMainId) return false;
    if (mlSimilarIds.includes(apple._id)) return false;
    return true;
  });

  // Toggle view between table and picture
  const handleToggle = () => {
    setViewMode((prev) => (prev === "table" ? "picture" : "table"));
  };

  // Define columns for table view
  const columns = [
    { key: "acno", label: "ACNO" },
    { key: "ACCESSION", label: "Accession" },
    { key: "CULTIVAR NAME", label: "Cultivar Name" },
    { key: "E Origin Country", label: "E Origin Country" },
    { key: "E Origin Province", label: "E Origin Province" },
    { key: "E Origin City", label: "E Origin City" },
    { key: "E pedigree", label: "E Pedigree" },
    { key: "E GENUS", label: "E Genus" },
    { key: "E SPECIES", label: "E Species" },
  ];

  // Table view layout including ML recommendations
  // pick a sensible row height
const ROW_HEIGHT = 48;

// choose a viewport height for the list (under your filters/controls)
const LIST_HEIGHT = 600; // or compute from window height if you want

// Removed unused COLS_TEMPLATE variable

const renderTableLayout = () => {
  // Build a flat array of rows in display order:
  // (ML sections + remaining results). We’ll render each “row”
  // by mapping over `columns`.
  const rows = [];
  if (recommendations?.["Main Result"]) {
    rows.push({ __type: "hdr", text: "Result" });
    rows.push({ __type: "item", data: recommendations["Main Result"] });
    if (recommendations["Similar Results"]?.length) {
      rows.push({ __type: "hdr", text: "You might also like" });
      recommendations["Similar Results"].forEach(d =>
        rows.push({ __type: "item", data: d })
      );
    }
    rows.push({ __type: "hdr", text: "Other Results" });
  }
  remainingResults.forEach(d => rows.push({ __type: "item", data: d }));

  const Row = ({ index, style }) => {
    const row = rows[index];

    if (row.__type === "hdr") {
      return (
        <div style={style} className="vt-row vt-row-hdr">
          <div className="vt-hdr">{row.text}</div>
        </div>
      );
    }

    const apple = row.data;
    return (
      <div
        style={style}
        className="vt-row vt-row-data"
        onClick={() => navigate(`/apple/${apple._id}`)}
      >
        {columns.map((col) => (
          <div key={col.key} className="vt-cell">
            {apple[col.key] || "None"}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="vt-wrap">
      {/* Sticky-like header (doesn’t scroll with list) */}
      <div className="vt-header">
        {columns.map((c) => (
          <div key={c.key} className="vt-th">{c.label}</div>
        ))}
      </div>

      {/* Virtualized body */}
      <List
        height={LIST_HEIGHT}
        itemCount={rows.length}
        itemSize={ROW_HEIGHT}
        width="100%"
        className="vt-list"
      >
        {Row}
      </List>
    </div>
  );
};


  // Picture view layout including ML recommendations
  const renderPictureLayout = () => {
    const renderCard = (apple, extraClass = "") => {
      const accession = apple["ACCESSION"];
      const keyUpper = String(accession || "").toUpperCase().trim();
      const keyRaw   = String(accession || "").trim();
      const cultivarName = apple["CULTIVAR NAME"] || "Unknown";
    
      // Fetch image list from mapping
      // Try UPPERCASE match first, then raw (covers different JSON key styles)
      const mapped = imagesMap?.[keyUpper] || imagesMap?.[keyRaw] || [];
      const urls = mapped.map((u) => `http://localhost:5001${u}`);
      console.debug("Slider images for", accession, urls.length, urls);

    
      return (
        <div
          key={apple._id}
          className={`apple-card ${extraClass}`}
          onClick={(e) => {
            // Prevent clicks on slider buttons/dots from navigating away
            if (e.target.closest(".ais-btn") || e.target.closest(".ais-dots")) return;
            navigate(`/apple/${apple._id}`);
          }}
        >
          <div className="apple-gallery">
            <AppleImageSlider urls={urls} altPrefix={cultivarName} height={220} />
          </div>
    
          <h3>{cultivarName}</h3>
          <p>Accession: {accession || "None"}</p>
        </div>
      );
    };
    

    return (
      <div className="picture-layout">
        {recommendations && recommendations["Main Result"] ? (
          <div className="main-result-section">
            <h3>Result</h3>
            <div className="results-grid">
              {renderCard(recommendations["Main Result"], "ml-main-card")}
            </div>
          </div>
        ) : (
          <div className="main-result-section">
            <h3>Result</h3>
            <div className="results-grid">
              {filteredApples.map((apple) => renderCard(apple))}
            </div>
          </div>
        )}
        {recommendations?.["Similar Results"]?.length > 0 ? (
          <div className="similar-section">
            <h3>You might also like</h3>
            <div className="similar-grid">
              {recommendations["Similar Results"].map((item) =>
                renderCard(item, "ml-similar-card")
              )}
            </div>
          </div>
        ) : (
          <div className="similar-section">
            <h3>You might also like</h3>
            <p style={{ textAlign: "center", marginTop: "20px" }}>
              No similar recommendations
            </p>
          </div>
        )}
        <div className="other-section">
          <h3>Other Results</h3>
          <div className="other-grid">
            {remainingResults.map((apple) => renderCard(apple))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="varieties-layout">
      <div className="filters-bar">
        <div className="filters-header">
          <h2 className="filters-title">Filter Varieties</h2>
          <button 
            className="reset-btn"
            onClick={handleReset}
          >
            <svg className="reset-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset All
          </button>
        </div>
        
        <div className="filters-grid">
          {/* ACNO Filter */}
          <div className="filter-group">
            <label className="filter-label">ACNO</label>
            <select 
              name="acno" 
              value={filters.acno} 
              onChange={(e) => setFilters(prev => ({ ...prev, acno: e.target.value }))}
              className="filter-select"
            >
              <option value="">All ACNO</option>
              {filterOptions.acnoOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>

          {/* Accession Filter */}
          <div className="filter-group">
            <label className="filter-label">Accession</label>
            <select 
              name="accession" 
              value={filters.accession} 
              onChange={(e) => setFilters(prev => ({ ...prev, accession: e.target.value }))}
              className="filter-select"
            >
              <option value="">All Accessions</option>
              {filterOptions.accessionOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>

          {/* Origin Country Filter */}
          <div className="filter-group">
            <label className="filter-label">Origin Country</label>
            <select 
              name="originCountry" 
              value={filters.originCountry} 
              onChange={(e) => setFilters(prev => ({ ...prev, originCountry: e.target.value }))}
              className="filter-select"
            >
              <option value="">All Countries</option>
              {filterOptions.originCountryOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>

          {/* Origin Province Filter */}
          <div className="filter-group">
            <label className="filter-label">Origin Province</label>
            <select 
              name="originProvince" 
              value={filters.originProvince} 
              onChange={(e) => setFilters(prev => ({ ...prev, originProvince: e.target.value }))}
              className="filter-select"
            >
              <option value="">All Provinces</option>
              {filterOptions.originProvinceOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>

          {/* Origin City Filter */}
          <div className="filter-group">
            <label className="filter-label">Origin City</label>
            <select 
              name="originCity" 
              value={filters.originCity} 
              onChange={(e) => setFilters(prev => ({ ...prev, originCity: e.target.value }))}
              className="filter-select"
            >
              <option value="">All Cities</option>
              {filterOptions.originCityOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>

          {/* E Pedigree Filter */}
          <div className="filter-group">
            <label className="filter-label">E Pedigree</label>
            <select 
              name="ePedigree" 
              value={filters.ePedigree} 
              onChange={(e) => setFilters(prev => ({ ...prev, ePedigree: e.target.value }))}
              className="filter-select"
            >
              <option value="">All Pedigrees</option>
              {filterOptions.ePedigreeOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>

          {/* E Genus Filter */}
          <div className="filter-group">
            <label className="filter-label">E Genus</label>
            <select 
              name="eGenus" 
              value={filters.eGenus} 
              onChange={(e) => setFilters(prev => ({ ...prev, eGenus: e.target.value }))}
              className="filter-select"
            >
              <option value="">All Genera</option>
              {filterOptions.eGenusOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>

          {/* E Species Filter */}
          <div className="filter-group">
            <label className="filter-label">E Species</label>
            <select 
              name="eSpecies" 
              value={filters.eSpecies} 
              onChange={(e) => setFilters(prev => ({ ...prev, eSpecies: e.target.value }))}
              className="filter-select"
            >
              <option value="">All Species</option>
              {filterOptions.eSpeciesOptions.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="results-wrap">
        <div className="results-controls">
          <div className="view-toggle">
            <label className="switch">
              <input
                type="checkbox"
                checked={viewMode === "picture"}
                onChange={handleToggle}
              />
              <span className="slider round"></span>
            </label>
            <span className="view-label">
              {viewMode === "picture" ? "Picture View" : "Table View"}
            </span>
          </div>
          
          <div className="search-container">
            <input
              type="text"
              placeholder="Search varieties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </div>
        </div>

        <div className="table-wrap">
          {filteredApples.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🍎</div>
              <h3>No varieties found</h3>
              <p>Try adjusting your filters or search terms to see more results.</p>
            </div>
          ) : (
            viewMode === "table" ? renderTableLayout() : renderPictureLayout()
          )}
        </div>
      </div>
    </section>
  );
}
