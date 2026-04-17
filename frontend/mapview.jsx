import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";
import socket from "./socket.js";

// Fix marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom ambulance icon 🚑
const ambulanceIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2967/2967350.png",
  iconSize: [40, 40],
});

const center = [18.5204, 73.8567]; // Pune

export default function MapView() {
  const [ambulance, setAmbulance] = useState(center);
  const [path, setPath] = useState([center]);

  useEffect(() => {
    socket.on("ambulanceLocationUpdate", (data) => {
      const newPos = [data.lat, data.lng];
      setAmbulance(newPos);
      setPath((prev) => [...prev, newPos]);
    });

    return () => socket.off("ambulanceLocationUpdate");
  }, []);

  return (
    <MapContainer center={center} zoom={14} style={{ height: "100vh" }}>
      {/* OpenStreetMap tiles */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Ambulance Marker */}
      <Marker position={ambulance} icon={ambulanceIcon} />

      {/* Route Path */}
      <Polyline positions={path} color="red" />
    </MapContainer>
  );
}