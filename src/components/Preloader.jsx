import React, { useState, useEffect, useRef } from 'react';

export default function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState('ESTABLISHING SCAN DATA BUFFER...');
  const [isHidden, setIsHidden] = useState(false);
  const frameCount = 40;
  const loadedRef = useRef(0);
  const imageFolder = './ezgif-3fb4d34ba323be51-jpg';

  useEffect(() => {
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameIndexStr = i.toString().padStart(3, '0');
      img.src = `${imageFolder}/ezgif-frame-${frameIndexStr}.jpg`;

      const handleLoad = () => {
        loadedRef.current++;
        const pct = Math.round((loadedRef.current / frameCount) * 100);
        setPercent(pct);

        if (pct < 40) {
          setStatusText('DECOMPRESSING CRYOGENIC CORE SENSORS...');
        } else if (pct < 80) {
          setStatusText('BUFFERING HIGH-RESOLUTION ROTATION PATHS...');
        } else {
          setStatusText('ACTIVATING HIGH-DPI CANVAS RENDERER...');
        }

        if (loadedRef.current === frameCount) {
          setTimeout(() => {
            setIsHidden(true);
            onComplete();
          }, 600);
        }
      };

      img.onload = handleLoad;
      img.onerror = handleLoad;
    }
  }, []);

  const dashoffset = 283 - (283 * (percent / 100));

  if (isHidden) return null;

  return (
    <div
      id="preloader"
      style={{
        opacity: percent === 100 ? 0 : 1,
        visibility: percent === 100 ? 'hidden' : 'visible',
      }}
    >
      <div className="preloader-content">
        {/* Circular progress ring */}
        <div className="loader-ring">
          <svg viewBox="0 0 100 100">
            <circle className="bg-circle" cx="50" cy="50" r="45" />
            <circle
              className="loading-circle"
              cx="50"
              cy="50"
              r="45"
              style={{ strokeDashoffset: dashoffset }}
            />
          </svg>
          <div className="loader-percentage" id="loader-percentage-text">
            {percent}%
          </div>
        </div>

        {/* Text and bar */}
        <div className="loader-text-wrapper">
          <div className="loader-title">TITAN V-40 BOOT SEQUENCE</div>
          <div className="loader-status" id="loader-status-text">
            {statusText}
          </div>
          <div className="telemetry-bar">
            <div
              className="telemetry-fill"
              id="loader-progress-bar"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
