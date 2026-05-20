import createGlobe from 'cobe';
import { useEffect, useRef } from 'react';

export default function CobeGlobe() {
  const canvasRef = useRef();
  const pointerInteracting = useRef(null);
  const pointerInteractionStart = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ phi: 0, theta: 0 });

  useEffect(() => {
    let phi = 0;
    let theta = 0;
    let globe = null;

    const initGlobe = () => {
      if (!canvasRef.current) return;
      
      const width = canvasRef.current.offsetWidth || 400;

      globe = createGlobe(canvasRef.current, {
        devicePixelRatio: 2,
        width: width * 2,
        height: width * 2,
        phi: 0,
        theta: 0,
        dark: 1, 
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: 6,
        baseColor: [0.1, 0.1, 0.1], 
        markerColor: [0.1, 0.8, 1], // Cyan-blue marker
        glowColor: [0.02, 0.7, 0.8], // Glow color
        markers: [
          { location: [27.7172, 85.3240], size: 0.05 } // Kathmandu
        ],
        onRender: (state) => {
          // If not interacting, auto-rotate slowly around the Y-axis (phi)
          if (!pointerInteracting.current) {
            phi += 0.005;
          }
          state.phi = phi + rotationRef.current.phi;
          state.theta = theta + rotationRef.current.theta;
        }
      });
    };

    const timeoutId = setTimeout(initGlobe, 50);

    return () => {
      clearTimeout(timeoutId);
      if (globe) {
        globe.destroy();
      }
    };
  }, []);

  return (
    <div style={{ width: '100%', maxWidth: 400, aspectRatio: 1, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = true;
          pointerInteractionStart.current = { x: e.clientX, y: e.clientY };
          canvasRef.current.style.cursor = 'grabbing';
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          canvasRef.current.style.cursor = 'grab';
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          canvasRef.current.style.cursor = 'grab';
        }}
        onPointerMove={(e) => {
          if (pointerInteracting.current !== null) {
            const deltaX = e.clientX - pointerInteractionStart.current.x;
            const deltaY = e.clientY - pointerInteractionStart.current.y;
            
            // Divide by a factor to control drag sensitivity
            rotationRef.current.phi += deltaX * 0.005;
            rotationRef.current.theta += deltaY * 0.005;
            
            // Limit vertical tilt (theta) to avoid flipping upside down
            rotationRef.current.theta = Math.max(-1.4, Math.min(1.4, rotationRef.current.theta));
            
            pointerInteractionStart.current = { x: e.clientX, y: e.clientY };
          }
        }}
        style={{ width: '100%', height: '100%', contain: 'layout paint size', opacity: 0.9, cursor: 'grab' }}
      />
    </div>
  );
}
