import { useEffect, useRef } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import { fromLonLat } from 'ol/proj';

export function useMapInstance(targetRef: React.RefObject<HTMLDivElement | null>) {
  const mapRef = useRef<Map | null>(null);

  useEffect(() => {
    if (!targetRef.current || mapRef.current) return;

    mapRef.current = new Map({
      target: targetRef.current,
      view: new View({
        center: fromLonLat([34.6553, 31.8044]), // Centered on Ashdod
        zoom: 11,
      }),
    });

    return () => {
      mapRef.current?.setTarget(undefined);
      mapRef.current = null;
    };
  }, [targetRef]);

  return mapRef;
}