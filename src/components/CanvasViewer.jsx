import React, { useEffect, useRef, useState } from 'react';

export default function CanvasViewer() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const requestRef = useRef(null);
  
  // State for title overlay opacity and visibility
  const [overlayOpacity, setOverlayOpacity] = useState(1);
  const [overlayVisible, setOverlayVisible] = useState(true);

  const frameCount = 40;
  const imageFolder = './ezgif-3fb4d34ba323be51-jpg';

  // State to track scroll and animation frames
  const animStateRef = useRef({
    targetFrame: 0,
    currentFrame: 0,
    lerpFactor: 0.25,
  });

  useEffect(() => {
    // 1. Preload images into memory
    const loadedImages = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameIndexStr = i.toString().padStart(3, '0');
      img.src = `${imageFolder}/ezgif-frame-${frameIndexStr}.jpg`;
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // 2. High-DPI Canvas Sizing
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      drawActiveFrame();
    };

    // 3. Render active frame based on current interpolated state
    const drawActiveFrame = () => {
      const context = canvas.getContext('2d');
      if (!context) return;

      const activeIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(animStateRef.current.currentFrame))
      );
      const img = imagesRef.current[activeIndex];

      if (!img || !img.complete) return;

      context.clearRect(0, 0, canvas.width, canvas.height);

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;

      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth, drawHeight, drawX, drawY;

      // Cover / Fill math: Scales the image so the entire canvas is filled
      if (imgRatio > canvasRatio) {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgRatio;
        drawX = (canvasWidth - drawWidth) / 2;
        drawY = 0;
      } else {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgRatio;
        drawX = 0;
        drawY = (canvasHeight - drawHeight) / 2;
      }

      context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };

    // 4. Scroll mapping calculator
    const handleScroll = () => {
      const spacer = document.querySelector('.scroll-spacer');
      if (!spacer) return;

      const rect = spacer.getBoundingClientRect();
      const spacerHeight = rect.height;
      const scrollYOffset = -rect.top;

      let scrollPercent = scrollYOffset / spacerHeight;
      scrollPercent = Math.max(0, Math.min(1, scrollPercent));

      // Map progress to target frame index (0 to 39)
      animStateRef.current.targetFrame = scrollPercent * (frameCount - 1);

      // Title overlay opacity fade out completes at 30% scroll
      const fadeThreshold = 0.3;
      if (scrollPercent < fadeThreshold) {
        const opacity = 1 - scrollPercent / fadeThreshold;
        setOverlayOpacity(opacity);
        setOverlayVisible(true);
      } else {
        setOverlayOpacity(0);
        setOverlayVisible(false);
      }
    };

    // 5. Continuous Lerping Rendering Loop
    const renderLoop = () => {
      const state = animStateRef.current;
      state.currentFrame += (state.targetFrame - state.currentFrame) * state.lerpFactor;
      drawActiveFrame();
      requestRef.current = requestAnimationFrame(renderLoop);
    };

    // Initialize dimensions and listeners
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('touchmove', handleScroll, { passive: true });

    // Initial check
    handleScroll();

    // Start loop
    requestRef.current = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchmove', handleScroll);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  return (
    <div className="canvas-container" ref={containerRef}>
      {/* Dynamic scanlines / grid overlay for a high-tech vibe */}
      <div className="visualizer-bg">
        <div className="grid-overlay" />
        <div className="circle-overlay" />
      </div>

      <canvas id="tank-canvas" ref={canvasRef} />

      {/* Floating typography overlay */}
      <div
        className="title-overlay"
        id="interactive-overlay"
        style={{
          opacity: overlayOpacity,
          visibility: overlayVisible ? 'visible' : 'hidden',
          transition: 'opacity 0.08s linear, visibility 0.08s linear',
        }}
      >
        <h1 className="viewer-title">TITAN V-40</h1>
        <p className="viewer-subtitle">STEEL TANK DIVISION</p>
      </div>
    </div>
  );
}
