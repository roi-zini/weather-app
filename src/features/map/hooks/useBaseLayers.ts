import { useEffect } from 'react';
import Map from 'ol/Map';
import TileLayer from 'ol/layer/Tile';
import WMTS from 'ol/source/WMTS';
import WMTSTileGrid from 'ol/tilegrid/WMTS';
import { get as getProjection } from 'ol/proj';
import { getTopLeft, getWidth } from 'ol/extent';

export function useWmtsLayer(mapInstance: React.MutableRefObject<Map | null>) {
  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    // Define standard Web Mercator projection extent
    const projection = getProjection('EPSG:3857');
    if (!projection) return;
    const projectionExtent = projection.getExtent();
    const size = getWidth(projectionExtent) / 256;

    // Generate resolutions and matrix IDs matching the tile grid
    const resolutions = new Array(19);
    const matrixIds = new Array(19);
    for (let z = 0; z < 19; ++z) {
      resolutions[z] = size / Math.pow(2, z);
      matrixIds[z] = z;
    }

    // Create the WMTS tile layer pointing to a public endpoint
    const wmtsLayer = new TileLayer({
      opacity: 0.9,
      source: new WMTS({
        url: 'https://mrdata.usgs.gov/mapcache/wmts',
        layer: 'sgmc2',
        matrixSet: 'GoogleMapsCompatible',
        format: 'image/png',
        projection: projection,
        tileGrid: new WMTSTileGrid({
          origin: getTopLeft(projectionExtent),
          resolutions: resolutions,
          matrixIds: matrixIds,
        }),
        style: 'default',
        wrapX: true,
      }),
    });
    

    map.addLayer(wmtsLayer);

    return () => {
      map.removeLayer(wmtsLayer);
    };
  }, [mapInstance]);
}