import React, { useState, useRef } from 'react';
import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import L, { LatLng } from 'leaflet';
import Modal from './Mod';

type LatLngTuple = [number, number];

const MapWithSelection: React.FC = () => {
  const [coords, setCoords] = useState<LatLngTuple[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempLayer, setTempLayer] = useState<L.Polygon | null>(null);
  const polygonPointsRef = useRef<LatLng[]>([]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (tempLayer) {
      tempLayer.remove();
      setTempLayer(null);
    }
    polygonPointsRef.current = [];
    setCoords([]);
  };

  const MapEvents = () => {
    const map = useMapEvents({
      click(e) {
        const newPoint = e.latlng;
        polygonPointsRef.current = [...polygonPointsRef.current, newPoint];

        if (tempLayer) {
          tempLayer.setLatLngs(polygonPointsRef.current);
        } else {
          const layer = L.polygon([polygonPointsRef.current], { color: 'red' }).addTo(map);
          setTempLayer(layer);
        }
      },
      contextmenu(e) {
        e.originalEvent.preventDefault();
        
        if (polygonPointsRef.current.length >= 3) {
          const coordsArray: LatLngTuple[] = polygonPointsRef.current.map(p => [p.lat, p.lng]);
          setCoords(coordsArray);
          setIsModalOpen(true);
        } else {
          // Удаляем все точки, если их меньше 3
          polygonPointsRef.current = [];
          if (tempLayer) {
            tempLayer.remove();
            setTempLayer(null);
          }
        }
      },
    });

    return null;
  };

  return (
    <div style={{ position: 'relative', height: '500px', width: '100%' }}>
      <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapEvents />
      </MapContainer>

      {isModalOpen && <Modal coords={coords} onClose={handleCloseModal} />}
    </div>
  );
};

export default MapWithSelection;