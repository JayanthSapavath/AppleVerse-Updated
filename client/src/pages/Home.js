import React from "react";
import { useNavigate } from "react-router-dom";
import HomeHero from "../components/HomeHero";
import FeatureGrid from "../components/FeatureGrid";
import StoriesRow from "../components/StoriesRow";
import "../styles/Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Video Hero Section */}
          <HomeHero variant="static" />

          {/* Feature Overview Section */}
          <div className="fc-wrap">
            <div className="fc-heading">
              <h2 id="fc-heading">Discover the Apple Universe</h2>
              <p className="fc-sub">Powered by cutting-edge technology and global expertise</p>
            </div>
            <FeatureGrid />
          </div>

          {/* Stories Section */}
          <StoriesRow />


          {/* Community UGC Band */}
          <section className="community-section">
            <div className="container">
              <h2 className="section-title">Community Voices</h2>
              <div className="community-grid">
                <div className="community-card">
                  <div className="community-avatar">👨‍🌾</div>
                  <p className="community-quote">"AppleVerse helped me discover the perfect apple variety for my orchard. The AI recommendations are spot on!"</p>
                  <div className="community-author">— Mike Chen, Orchard Owner</div>
                </div>
                <div className="community-card">
                  <div className="community-avatar">🔬</div>
                  <p className="community-quote">"As a researcher, I appreciate the detailed genetic information and breeding history available here."</p>
                  <div className="community-author">— Dr. Sarah Johnson, Botanist</div>
                </div>
                <div className="community-card">
                  <div className="community-avatar">🍎</div>
                  <p className="community-quote">"The community features are amazing. I've learned so much from fellow apple enthusiasts!"</p>
                  <div className="community-author">— Emma Davis, Apple Enthusiast</div>
      </div>
          </div>
        </div>
          </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>The AppleVerse Story</h2>
              <p>
                Born from passion, built for discovery. AppleVerse isn't just a database—it's your gateway to the incredible world of apple diversity. 
                We're on a mission to connect enthusiasts, researchers, and growers with the most comprehensive collection of apple varieties ever assembled.
              </p>
              <p>
                From ancient heritage varieties that tell stories of the past to cutting-edge modern cultivars pushing the boundaries of taste and resilience, 
                every apple in our collection has a story. And we're here to help you discover yours.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <strong>Research-Grade Data:</strong> Accurate botanical and breeding information
                </div>
                <div className="about-feature">
                  <strong>Visual Database:</strong> High-quality images for identification and appreciation
                </div>
                <div className="about-feature">
                  <strong>Smart Search:</strong> Advanced filtering and AI-powered recommendations
                </div>
                <div className="about-feature">
                  <strong>Global Scope:</strong> Varieties from North America, Europe, Asia, and beyond
          </div>
          </div>
        </div>
            <div className="about-image">
              <div className="image-placeholder">
                🍎🍏🍎
          </div>
        </div>
      </div>
    </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="section-title">Ready to Dive In?</h2>
            <p className="cta-text">Join thousands of apple enthusiasts exploring the world's most comprehensive collection. Your adventure starts now.</p>
            <div className="cta-buttons">
              <button 
                className="btn-primary"
                onClick={() => navigate("/data-view")}
              >
                Explore Now
              </button>
              <button 
                className="btn-secondary"
                onClick={() => navigate("/community")}
              >
                Join the Community
              </button>
      </div>
      </div>
        </div>
      </section>
    </div>
  );
}