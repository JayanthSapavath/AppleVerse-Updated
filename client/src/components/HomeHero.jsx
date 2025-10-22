import React, { useState, useEffect, useRef, useCallback } from 'react';
import './HomeHero.css';

const HomeHero = ({ variant = "video" }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoSupported, setVideoSupported] = useState(true);
  const [shouldAutoplay, setShouldAutoplay] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const videoRef = useRef(null);
  const playTimeoutRef = useRef(null);

  // Check for reduced motion preference
  const checkReducedMotion = useCallback(() => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Check for data saver preference
  const checkDataSaver = useCallback(() => {
    return navigator.connection?.saveData === true;
  }, []);

  // Determine if autoplay should be disabled
  useEffect(() => {
    const reducedMotion = checkReducedMotion();
    const dataSaver = checkDataSaver();
    
    // For demo purposes, always try to autoplay unless user explicitly disabled motion
    setShouldAutoplay(!reducedMotion && variant === "video");
    
    // Fallback timeout - if video doesn't load in 5 seconds, show dynamic background
    const fallbackTimeout = setTimeout(() => {
      if (!isVideoLoaded) {
        console.log('Video loading timeout, showing fallback');
        setShowFallback(true);
        setVideoSupported(false);
      }
    }, 5000);
    
    return () => clearTimeout(fallbackTimeout);
  }, [checkReducedMotion, checkDataSaver, variant, isVideoLoaded]);

  // Handle video loading
  const handleVideoLoad = useCallback(() => {
    console.log('Video loaded successfully!');
    setIsVideoLoaded(true);
    setShowFallback(false);
    
    if (shouldAutoplay && videoRef.current) {
      // Start playback immediately
      videoRef.current.play().catch(error => {
        console.log('Autoplay prevented:', error);
        setVideoSupported(false);
        setShowFallback(true);
      });
    }
  }, [shouldAutoplay]);

  // Handle video error
  const handleVideoError = useCallback(() => {
    console.log('Video failed to load, falling back to static image');
    setVideoSupported(false);
    setShowFallback(true);
  }, []);

  // Handle play/pause toggle
  const togglePlayPause = useCallback(() => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  // Handle video play/pause events
  const handlePlay = useCallback(() => setIsPlaying(true), []);
  const handlePause = useCallback(() => setIsPlaying(false), []);

  // Page Visibility API - pause when tab hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!videoRef.current) return;

      if (document.hidden) {
        if (!videoRef.current.paused) {
          videoRef.current.pause();
        }
      } else if (shouldAutoplay && isVideoLoaded) {
        videoRef.current.play().catch(() => {
          // Autoplay blocked, user will need to click play
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [shouldAutoplay, isVideoLoaded]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (playTimeoutRef.current) {
        clearTimeout(playTimeoutRef.current);
      }
    };
  }, []);

  // Check if we should show video or fallback to static
  const showVideo = variant === "video" && videoSupported && isVideoLoaded && !showFallback;
  const showPoster = variant === "video" && !showVideo;

  return (
    <section className="home-hero">
      {/* Apple Splash Video Background */}
      {variant === "video" && (
        <video
          ref={videoRef}
          className="hero-video"
          aria-label="AppleVerse apple splash video wallpaper"
          poster="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onLoadedData={handleVideoLoad}
          onError={handleVideoError}
          onPlay={handlePlay}
          onPause={handlePause}
        >
          <source src="/videos/apple-splash.mp4" type="video/mp4" />
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
        </video>
      )}

      {/* Fallback Dynamic Background - Only show if video fails */}
      {showFallback && (
        <div className="hero-dynamic-bg">
          <div className="hero-bg-layer hero-bg-1"></div>
          <div className="hero-bg-layer hero-bg-2"></div>
          <div className="hero-bg-layer hero-bg-3"></div>
        </div>
      )}

      {/* Fallback Poster Image */}
      {showPoster && (
        <div 
          className="hero-poster"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80)'
          }}
        />
      )}

      {/* Static Fallback Background */}
      {variant === "image" && (
        <div className="hero-static-bg" />
      )}

      {/* Gradient Overlay */}
      <div className="hero-overlay" />

      {/* Foreground Content */}
      <div className="hero-content">
        <div className="hero-content-inner">
          <h1 className="hero-title">
            🍏 AppleVerse
          </h1>
          <p className="hero-subtitle">
            Discover the world's most comprehensive apple variety database
          </p>
          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={() => window.location.href = '/data-view'}
            >
              Start Exploring
            </button>
            <button 
              className="btn-secondary"
              onClick={() => window.location.href = '/about'}
            >
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Video Control Button - Removed */}
    </section>
  );
};

export default HomeHero;
