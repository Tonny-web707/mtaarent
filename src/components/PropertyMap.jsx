
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function PropertyMap({ property }) {
  // Check whether valid coordinates are available
  const latitude = Number(property?.latitude);
  const longitude = Number(property?.longitude);

  const hasCoordinates =
    property?.latitude !== "" &&
    property?.latitude !== null &&
    property?.latitude !== undefined &&
    property?.longitude !== "" &&
    property?.longitude !== null &&
    property?.longitude !== undefined &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180;

  if (!hasCoordinates) {
    return (
      <div className="map-unavailable">
        <p>Property location coordinates are unavailable.</p>
      </div>
    );
  }

  return (
    <div className="property-map">
      <MapContainer
        center={[latitude, longitude]}
        zoom={15}
        scrollWheelZoom={false}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <CircleMarker
          center={[latitude, longitude]}
          radius={10}
          pathOptions={{
            color: "#176b50",
            fillColor: "#16a36a",
            fillOpacity: 0.9,
          }}
        >
          <Popup>
            <strong>{property.title}</strong>
            <br />
            {property.location}
          </Popup>
        </CircleMarker>
      </MapContainer>
    </div>
  );
}

export default PropertyMap;
