// Export the main container component to be used in views/layouts
export { MapContainer } from './MapContainer';

// Export individual hooks if other components need modular access
export { useWmtsLayer } from './hooks/useBaseLayers';
export { useMapInstance } from './hooks/useMapInstance';
export { useMouseCoordinates } from './hooks/useMouseCoordinates';
export { useVectorDraw } from './hooks/useVectorDraw';