import { useEffect, useState } from 'react';
import Map from 'ol/Map';
import { toLonLat } from 'ol/proj';

export function useMouseCoordinates(mapInstance: React.MutableRefObject<Map | null>) {
  const [coords, setCoords] = useState<{ lat: number; lon: number; zoom: number } | null>(null);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    const handlePointerMove = (event: any) => {
      // Transform map coordinate pixel/projection to WGS84 [longitude, latitude]
      const lonLat = toLonLat(event.coordinate);
      const currentZoom = map.getView().getZoom() || 0;

      setCoords({
        lon: Number(lonLat[0].toFixed(5)),
        lat: Number(lonLat[1].toFixed(5)),
        zoom: Number(currentZoom.toFixed(1)),
      });
    };

    map.on('pointermove', handlePointerMove);

    return () => {
      map.un('pointermove', handlePointerMove);
    };
  }, [mapInstance]);

  return coords;
}