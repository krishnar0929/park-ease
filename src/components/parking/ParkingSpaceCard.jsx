import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Shield, Zap, Car } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ParkingSpaceCard({ space }) {
  const spaceTypeColors = {
    outdoor: "bg-amber-100 text-amber-800",
    covered: "bg-blue-100 text-blue-800",
    garage: "bg-purple-100 text-purple-800",
    underground: "bg-slate-100 text-slate-800",
  };

  const getMainPhoto = () => {
    if (space.photos && space.photos.length > 0) {
      return space.photos[0];
    }
    return "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&q=80";
  };

  const getKeyAmenities = () => {
    const amenities = [];
    if (space.amenities?.security_cameras || space.amenities?.security_guard) {
      amenities.push({ icon: Shield, label: "24/7 Security" });
    }
    if (space.amenities?.electric_charging) {
      amenities.push({ icon: Zap, label: "EV Charging" });
    }
    if (space.amenities?.covered || space.space_type === 'covered' || space.space_type === 'garage') {
      amenities.push({ icon: Car, label: "Covered" });
    }
    return amenities.slice(0, 3);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`${createPageUrl("ParkingSpaceDetails")}?id=${space.id}`}>
        <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white group cursor-pointer">
          <div className="relative h-64 overflow-hidden">
            <img
              src={getMainPhoto()}
              alt={space.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            <Badge 
              className={`absolute top-4 right-4 ${spaceTypeColors[space.space_type]} border-0 shadow-lg font-semibold`}
            >
              {space.space_type}
            </Badge>

            {space.rating > 0 && (
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-sm">{space.rating.toFixed(1)}</span>
              </div>
            )}

            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex gap-2">
                {getKeyAmenities().map((amenity, index) => (
                  <div
                    key={index}
                    className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-medium"
                  >
                    <amenity.icon className="w-3.5 h-3.5" />
                    <span>{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <CardContent className="p-5">
            <h3 className="font-bold text-lg text-slate-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
              {space.title}
            </h3>
            
            <div className="flex items-start gap-2 text-slate-600 mb-4">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-sm line-clamp-2">{space.address}, {space.city}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div>
                <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  ${space.price_per_hour}
                </p>
                <p className="text-xs text-slate-500">per hour</p>
              </div>
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white shadow-lg"
              >
                View Details
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}