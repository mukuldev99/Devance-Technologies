import { useState, useEffect, useRef } from 'react';
import './CssGlobe.css';

export default function CssGlobe() {
  const [xOffset, setXOffset] = useState(0);
  const [yOffset, setYOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  
  const autoSpinSpeed = 0.4; // Pixels per frame
  const dragSensitivityX = 1.0;
  const dragSensitivityY = 0.8;
  
  const pointerStart = useRef({ x: 0, y: 0 });
  const dragStartOffset = useRef({ x: 0, y: 0 });
  const mapOffset = useRef({ x: 0, y: 0 });
  const animationFrameId = useRef(null);

  // Auto-spin loop when not dragging
  useEffect(() => {
    const tick = () => {
      if (!isDragging) {
        mapOffset.current.x -= autoSpinSpeed;
        
        // Loop the map horizontally: wraps around at -400px (width of one map layer)
        if (mapOffset.current.x <= -400) {
          mapOffset.current.x += 400;
        }
        
        setXOffset(mapOffset.current.x);
      }
      animationFrameId.current = requestAnimationFrame(tick);
    };

    animationFrameId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId.current);
  }, [isDragging]);

  const handlePointerDown = (e) => {
    e.preventDefault(); // Stop text selection and browser default ghost-drag cursor
    setIsDragging(true);
    
    // Capture pointer events even if the mouse slips off the globe boundary
    e.currentTarget.setPointerCapture(e.pointerId);
    
    pointerStart.current = { x: e.clientX, y: e.clientY };
    dragStartOffset.current = { x: mapOffset.current.x, y: mapOffset.current.y };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();

    const deltaX = e.clientX - pointerStart.current.x;
    const deltaY = e.clientY - pointerStart.current.y;

    // Apply drag displacement from start coordinates
    let newX = dragStartOffset.current.x + deltaX * dragSensitivityX;
    
    // Ensure seamless wrapping around [ -400, 0 ]
    while (newX < -400) newX += 400;
    while (newX > 0) newX -= 400;
    
    mapOffset.current.x = newX;
    setXOffset(newX);

    // Apply drag displacement from start coordinates for Y (vertical tilt)
    let newY = dragStartOffset.current.y + deltaY * dragSensitivityY;
    newY = Math.max(-45, Math.min(45, newY));
    
    mapOffset.current.y = newY;
    setYOffset(newY);
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (err) {
      // Safeguard for release capture failures
    }
  };

  return (
    <div className="globe-container">
      <div 
        className="globe-sphere"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        {/* Glow behind the globe */}
        <div className="globe-glow"></div>
        
        {/* The spinning map */}
        <div 
          className="globe-map"
          style={{ 
            transform: `translate3d(${xOffset}px, ${yOffset}px, 0)`,
            transition: isDragging ? 'none' : 'transform 0.15s cubic-bezier(0.1, 0.8, 0.2, 1)'
          }}
        >
          {/* We use two identical map images side by side to create a seamless loop */}
          <div className="map-image map-1"></div>
          <div className="map-image map-2"></div>
        </div>

        {/* Inner shadow/highlight to make it look like a sphere */}
        <div className="globe-overlay"></div>
      </div>
    </div>
  );
}
