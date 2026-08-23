import { useEffect, useRef } from 'react';
import Map from 'ol/Map';
import { Vector as VectorLayer } from 'ol/layer';
import { Vector as VectorSource } from 'ol/source';
import { Draw } from 'ol/interaction';
import { Geometry } from 'ol/geom';

export function useVectorDraw(
  mapInstance: React.MutableRefObject<Map | null>,
  isDrawing: boolean,
  onPolygonDrawn?: (geometry: Geometry) => void
) {
  const vectorSourceRef = useRef(new VectorSource());
  const drawInteractionRef = useRef<Draw | null>(null);

  // Initialize vector layer for drawings
  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    const vectorLayer = new VectorLayer({
      source: vectorSourceRef.current,
    });

    map.addLayer(vectorLayer);

    return () => {
      map.removeLayer(vectorLayer);
    };
  }, [mapInstance]);

  // Handle active drawing state toggle
  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    if (isDrawing) {
      const draw = new Draw({
        source: vectorSourceRef.current,
        type: 'Polygon',
      });

      draw.on('drawend', (event) => {
        const geometry = event.feature.getGeometry();
        if (geometry && onPolygonDrawn) {
          onPolygonDrawn(geometry);
        }
      });

      map.addInteraction(draw);
      drawInteractionRef.current = draw;
    } else if (drawInteractionRef.current) {
      map.removeInteraction(drawInteractionRef.current);
      drawInteractionRef.current = null;
    }

    return () => {
      if (drawInteractionRef.current) {
        map.removeInteraction(drawInteractionRef.current);
      }
    };
  }, [mapInstance, isDrawing, onPolygonDrawn]);

  return { vectorSource: vectorSourceRef.current };
}