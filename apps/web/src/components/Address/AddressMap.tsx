import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export type Coordinates = {
  latitude: number;
  longitude: number;
};

type AddressMapProps = {
  position: Coordinates | null;
  onPositionChange: (position: Coordinates) => void;
};

const markerIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapPositionSync({ position }: { position: Coordinates | null }) {
  const map = useMap();

  useEffect(() => {
    if (!position) return;
    map.setView([position.latitude, position.longitude], 16);
  }, [position, map]);

  return null;
}

function MapClickHandler({
  onPositionChange,
}: {
  onPositionChange: AddressMapProps["onPositionChange"];
}) {
  useMapEvents({
    click(event) {
      onPositionChange({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

function MapMarker({ position, onPositionChange }: AddressMapProps) {
  if (!position) return null;

  return (
    <Marker
      position={[position.latitude, position.longitude]}
      icon={markerIcon}
      draggable
      eventHandlers={{
        dragend(event) {
          const location = event.target.getLatLng();
          onPositionChange({
            latitude: location.lat,
            longitude: location.lng,
          });
        },
      }}
    />
  );
}

export default function AddressMap({
  position,
  onPositionChange,
}: AddressMapProps) {
  const defaultCenter: [number, number] = [-6.2088, 106.8456];
  const center: [number, number] = position
    ? [position.latitude, position.longitude]
    : defaultCenter;

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200">
      <MapContainer
        center={center}
        zoom={13}
        className="h-[400px] w-full"
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapPositionSync position={position} />

        <MapClickHandler onPositionChange={onPositionChange} />

        <MapMarker position={position} onPositionChange={onPositionChange} />
      </MapContainer>
    </div>
  );
}
