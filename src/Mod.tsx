import React from 'react';
import { LatLng } from 'leaflet';

type LatLngTuple = [number, number];

interface ModalProps {
  coords: LatLngTuple[];
  onClose: () => void;
}

const calculateCentroid = (coords: LatLngTuple[]): LatLngTuple => {
  const sum = coords.reduce((acc, [lat, lng]) => {
    acc.lat += lat;
    acc.lng += lng;
    return acc;
  }, { lat: 0, lng: 0 });

  return [sum.lat / coords.length, sum.lng / coords.length];
};

const Modal: React.FC<ModalProps> = ({ coords, onClose }) => {
  const centroid = calculateCentroid(coords);

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <h2 style={modalStyles.title}>Координаты области</h2>
        
        <div style={modalStyles.section}>
          <h3 style={modalStyles.subtitle}>Граничные точки:</h3>
          <ul style={modalStyles.list}>
            {coords.map(([lat, lng], i) => (
              <li key={i} style={modalStyles.listItem}>
                {i + 1}. {lat.toFixed(5)}, {lng.toFixed(5)}
              </li>
            ))}
          </ul>
        </div>

        <div style={modalStyles.section}>
          <h3 style={modalStyles.subtitle}>Центр области:</h3>
          <p style={modalStyles.coordinate}>
            {centroid[0].toFixed(5)}, {centroid[1].toFixed(5)}
          </p>
        </div>

        <button 
          onClick={onClose}
          style={modalStyles.button}
        >
          OK
        </button>
      </div>
    </div>
  );
};

const modalStyles = {
  overlay: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '24px',
    width: '90%',
    maxWidth: '500px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
  },
  title: {
    marginTop: 0,
    marginBottom: '20px',
    color: '#333',
    fontSize: '1.5rem',
  },
  subtitle: {
    marginTop: 0,
    marginBottom: '10px',
    color: '#444',
    fontSize: '1.1rem',
  },
  section: {
    marginBottom: '20px',
  },
  list: {
    paddingLeft: '20px',
    margin: 0,
    maxHeight: '200px',
    overflowY: 'auto' as const,
  },
  listItem: {
    marginBottom: '8px',
    color: '#555',
  },
  coordinate: {
    padding: '8px',
    backgroundColor: '#f5f5f5',
    borderRadius: '4px',
    fontFamily: 'monospace',
  },
  button: {
    display: 'block',
    width: '100%',
    padding: '10px',
    backgroundColor: '#1890ff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginTop: '20px',
    transition: 'background-color 0.3s',
  },
};

export default Modal;