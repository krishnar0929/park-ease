import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function MapUpdater({ center }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, 12);
    }
  }, [center, map]);
  
  return null;
}

export default function MapView({ spaces }) {
  // Default center (USA center)
  const defaultCenter = [39.8283, -98.5795];
  
  // Calculate center based on available spaces with coordinates
  const spacesWithCoords = spaces.filter(s => s.latitude && s.longitude);
  const center = spacesWithCoords.length > 0
    ? [
        spacesWithCoords.reduce((sum, s) => sum + s.latitude, 0) / spacesWithCoords.length,
        spacesWithCoords.reduce((sum, s) => sum + s.longitude, 0) / spacesWithCoords.length
      ]
    : defaultCenter;

  const spaceTypeColors = {
    outdoor: "bg-amber-100 text-amber-800",
    covered: "bg-blue-100 text-blue-800",
    garage: "bg-purple-100 text-purple-800",
    underground: "bg-slate-100 text-slate-800",
  };

  return (
    <div className="h-[calc(100vh-200px)] rounded-2xl overflow-hidden shadow-xl border-2 border-slate-200">
      <MapContainer
        center={center}
        zoom={12}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <MapUpdater center={center} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {spacesWithCoords.map((space) => (
          <Marker
            key={space.id}
            position={[space.latitude, space.longitude]}
          >
            <Popup maxWidth={300}>
              <div className="p-2">
                <h3 className="font-bold text-lg mb-2">{space.title}</h3>
                <Badge className={`${spaceTypeColors[space.space_type]} border-0 mb-2`}>
                  {space.space_type}
                </Badge>
                <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{space.city}, {space.state}</span>
                </div>
                {space.rating > 0 && (
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{space.rating.toFixed(1)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-blue-600">
                    ${space.price_per_hour}
                  </span>
                  <span className="text-sm text-slate-600">per hour</span>
                </div>
                <Link to={`${createPageUrl("ParkingSpaceDetails")}?id=${space.id}`}>
                  <Button size="sm" className="w-full bg-gradient-to-r from-blue-600 to-teal-600">
                    View Details
                  </Button>
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}