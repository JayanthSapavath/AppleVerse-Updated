import React, { useEffect, useRef, useState } from "react";

/**
 * AppleImageSlider
 * - urls: array of absolute image URLs (e.g. http://localhost:5001/images/xxx.jpg)
 * - altPrefix: text for <img alt="">
 * - height: fixed height of the viewer (px). Tweak per your card layout.
 */
export default function AppleImageSlider({ urls = [], altPrefix = "", height = 220 }) {
  const [i, setI] = useState(0);
  const hasMany = urls.length > 1;
  const startX = useRef(0);
  const sliderRef = useRef(null);

  // Disable context menu (right click) + dragging on images
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    const prevent = (e) => e.preventDefault();
    el.addEventListener("contextmenu", prevent);
    return () => el.removeEventListener("contextmenu", prevent);
  }, []);

  const go = (delta) => {
    if (!hasMany) return;
    setI((prev) => {
      const next = prev + delta;
      if (next < 0) return urls.length - 1;
      if (next >= urls.length) return 0;
      return next;
    });
  };

  // Swipe
  const onTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) go(dx > 0 ? -1 : 1);
  };

  // Keyboard arrows when focused
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  if (!urls.length) {
    return <div className="ais-noimg" style={{ height }}>No Image</div>;
  }

  return (
    <div
      ref={sliderRef}
      className="ais"
      style={{ height, position: "relative", overflow: "hidden" }}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >

      {urls.map((src, idx) => (
        <img
          key={idx}
          className={"ais-img" + (idx === i ? " active" : "")}
          src={src}
          alt={`${altPrefix} – ${idx + 1}`}
          loading="lazy"
          draggable={false}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: idx === i ? 1 : 0,
            transition: "opacity 300ms ease",
            userSelect: "none",
            WebkitUserDrag: "none",
            pointerEvents: "none",     // ← image won’t steal clicks
          }}
        />
      
      ))}

      {hasMany && (
        <>
          <button
            className="ais-btn ais-prev"
            type="button"
            aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            style={{
              position: "absolute",
              top: "50%",
              left: 8,
              transform: "translateY(-50%)",
              zIndex: 5,
              width: 34,
              height: 34,
              borderRadius: "50%",
              border: "none",
              background: "rgba(0,0,0,0.5)",
              color: "#fff",
              fontSize: 20,
              cursor: "pointer",
              display: "grid",
              placeItems: "center",
            }}
          >
            ‹
          </button>

          <button
            className="ais-btn ais-next"
            type="button"
            aria-label="Next"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            style={{
              position: "absolute",
              top: "50%",
              right: 8,
              transform: "translateY(-50%)",
              zIndex: 5,
              width: 34,
              height: 34,
              borderRadius: "50%",
              border: "none",
              background: "rgba(0,0,0,0.5)",
              color: "#fff",
              fontSize: 20,
              cursor: "pointer",
              display: "grid",
              placeItems: "center",
            }}
          >
            ›
          </button>


          <div className="ais-dots" onClick={(e) => e.stopPropagation()}>
            {urls.map((_, idx) => (
              <button
                key={idx}
                className={"ais-dot" + (idx === i ? " active" : "")}
                aria-label={`Go to image ${idx + 1}`}
                onClick={(e) => { e.stopPropagation(); setI(idx); }}   // ← add stopPropagation
                type="button"
                style={{
                  width: 6, height: 6, borderRadius: 999, border: "none",
                  background: idx === i ? "#fff" : "rgba(255,255,255,0.6)",
                  margin: 3, cursor: "pointer", zIndex: 5
                }}
              />
            
            ))}
          </div>
        </>
      )}
    </div>
  );
}
