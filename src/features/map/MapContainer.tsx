import React, { useRef, useState } from 'react';
import { useMapInstance } from './hooks/useMapInstance';
import { useWmtsLayer } from './hooks/useBaseLayers';
import { useVectorDraw } from './hooks/useVectorDraw';
import Polygon from 'ol/geom/Polygon';
import 'ol/ol.css';

export const MapContainer: React.FC = () => {
  const mapElementRef = useRef<HTMLDivElement>(null);
  const [isDrawingMode, setIsDrawingMode] = useState(false);

  // Step 1: Initialize map instance
  const mapInstanceRef = useMapInstance(mapElementRef);

  // Step 2: Add base tiles
  useWmtsLayer(mapInstanceRef);

  // Step 3: Handle vector polygon drawing (Iteration 2 ready)
  useVectorDraw(mapInstanceRef, isDrawingMode, (geometry) => {
    if (geometry instanceof Polygon) {
      console.log('Polygon created:', geometry.getCoordinates());
    }
    setIsDrawingMode(false); // Disable mode after drawing one polygon
  });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Floating Toolbar for Map Actions */}
      <div style={{ position: 'absolute', top: '15px', right: '15px', zIndex: 500, background: 'white', padding: '8px', borderRadius: '4px', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}>
        <button 
          onClick={() => setIsDrawingMode(!isDrawingMode)}
          style={{ padding: '6px 12px', background: isDrawingMode ? '#e11d48' : '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {isDrawingMode ? 'Drawing Active...' : 'Draw Alert Polygon'}
        </button>
      </div>

      {/* Map DOM target */}
      <div ref={mapElementRef} style={{ width: '100%', height: '100%', position: 'absolute' }} />
    </div>
  );
};