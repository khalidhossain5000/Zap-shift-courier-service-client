import React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
const position = [23.685, 90.3563];
import "leaflet/dist/leaflet.css";

const BangladeshMap = ({districtData}) => {
  return (
    <div className="h-[500px]">
      <MapContainer className="h-full w-full " center={position} zoom={7} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {
          districtData.map((district)=><Marker position={[district?.latitude,district?.longitude]}>
          <Popup>
            {district?.covered_area}
          </Popup>
        </Marker>)
        }

      </MapContainer>
      
    </div>
  );
};

export default BangladeshMap;
