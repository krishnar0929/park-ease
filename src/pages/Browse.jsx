
import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, SlidersHorizontal, LayoutGrid, Map as MapIcon, ArrowRight, Shield, Clock, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ParkingSpaceCard from "../components/parking/ParkingSpaceCard";
import FilterDialog from "../components/parking/FilterDialog";
import MapView from "../components/parking/MapView";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Browse() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    spaceType: "all",
    vehicleSize: "all",
    insured: false, // Added: insured filter
    covered: false,
    security_cameras: false,
    lighting: false,
    electric_charging: false,
    valet_service: false,
    car_wash: false,
    wheelchair_accessible: false,
    security_guard: false,
    gated_entry: false,
  });

  const { data: parkingSpaces, isLoading } = useQuery({
    queryKey: ['parkingSpaces'],
    queryFn: () => base44.entities.ParkingSpace.filter({ status: 'active' }, '-created_date'),
    initialData: [],
  });

  const filteredSpaces = parkingSpaces.filter(space => {
    const matchesSearch = !searchQuery ||
      space.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      space.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      space.address?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrice =
      (!filters.minPrice || space.price_per_hour >= parseFloat(filters.minPrice)) &&
      (!filters.maxPrice || space.price_per_hour <= parseFloat(filters.maxPrice));

    const matchesType = filters.spaceType === "all" || space.space_type === filters.spaceType;
    const matchesSize = filters.vehicleSize === "all" || space.vehicle_size === filters.vehicleSize;
    const matchesInsured = !filters.insured || space.insurance_coverage === true; // Added: insured matching logic

    const matchesAmenities =
      (!filters.covered || space.amenities?.covered) &&
      (!filters.security_cameras || space.amenities?.security_cameras) &&
      (!filters.lighting || space.amenities?.lighting) &&
      (!filters.electric_charging || space.amenities?.electric_charging) &&
      (!filters.valet_service || space.amenities?.valet_service) &&
      (!filters.car_wash || space.amenities?.car_wash) &&
      (!filters.wheelchair_accessible || space.amenities?.wheelchair_accessible) &&
      (!filters.security_guard || space.amenities?.security_guard) &&
      (!filters.gated_entry || space.amenities?.gated_entry);

    return matchesSearch && matchesPrice && matchesType && matchesSize && matchesInsured && matchesAmenities; // Updated: included matchesInsured
  });

  const activeFilterCount = Object.entries(filters).filter(([key, value]) => {
    if (key === 'spaceType' || key === 'vehicleSize') return value !== 'all';
    if (key === 'minPrice' || key === 'maxPrice') return value !== '';
    return value === true;
  }).length;

  return (
    <div className="min-h-screen">
      {/* Hero Section with Animated Cars */}
      <div className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=1600')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
        
        {/* Animated Cars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 text-6xl"
            animate={{
              x: ['-10%', '110%'],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            🚗
          </motion.div>
          <motion.div
            className="absolute top-1/2 text-5xl"
            animate={{
              x: ['110%', '-10%'],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
              delay: 3,
            }}
          >
            🚙
          </motion.div>
          <motion.div
            className="absolute top-3/4 text-6xl"
            animate={{
              x: ['-10%', '110%'],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
              delay: 6,
            }}
          >
            🚕
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                Parking Space
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto">
              Secure, convenient parking spaces at your fingertips
            </p>

            {/* Search Bar */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-3 border border-white/20 shadow-2xl">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      placeholder="Enter city, address, or parking name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-14 bg-white text-slate-900 border-0 text-lg rounded-xl"
                    />
                  </div>
                  <Button
                    onClick={() => setShowFilters(true)}
                    variant="outline"
                    className="h-14 px-6 bg-white/90 hover:bg-white text-slate-900 border-0 rounded-xl font-semibold relative"
                  >
                    <SlidersHorizontal className="w-5 h-5 mr-2" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-teal-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                  <Button className="h-14 px-8 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white border-0 rounded-xl font-semibold text-lg shadow-lg">
                    <Search className="w-5 h-5 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Available Parking Spaces
            </h2>
            <p className="text-slate-600 mt-2">
              {filteredSpaces.length} {filteredSpaces.length === 1 ? 'space' : 'spaces'} found
            </p>
          </div>

          <Tabs value={viewMode} onValueChange={setViewMode} className="w-auto">
            <TabsList className="bg-white shadow-md">
              <TabsTrigger value="grid" className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4" />
                Grid
              </TabsTrigger>
              <TabsTrigger value="map" className="flex items-center gap-2">
                <MapIcon className="w-4 h-4" />
                Map
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-64 w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredSpaces.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-slate-400" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-3">No parking spaces found</h3>
            <p className="text-slate-600 mb-6">Try adjusting your search criteria or filters</p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setFilters({
                  minPrice: "",
                  maxPrice: "",
                  spaceType: "all",
                  vehicleSize: "all",
                  insured: false, // Updated: reset insured filter
                  covered: false,
                  security_cameras: false,
                  lighting: false,
                  electric_charging: false,
                  valet_service: false,
                  car_wash: false,
                  wheelchair_accessible: false,
                  security_guard: false,
                  gated_entry: false,
                });
              }}
              variant="outline"
            >
              Clear All Filters
            </Button>
          </div>
        ) : (
          <>
            {viewMode === "grid" ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatePresence>
                  {filteredSpaces.map((space) => (
                    <ParkingSpaceCard key={space.id} space={space} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <MapView spaces={filteredSpaces} />
            )}
          </>
        )}
      </div>

      {/* CTA Section with Animated Cars */}
      <div className="relative bg-gradient-to-br from-blue-900 via-teal-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1600')] bg-cover bg-center opacity-10" />
        
        {/* Animated Cars at Bottom */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute bottom-20 text-5xl"
            animate={{
              x: ['-10%', '110%'],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            🚐
          </motion.div>
          <motion.div
            className="absolute bottom-32 text-6xl"
            animate={{
              x: ['110%', '-10%'],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "linear",
              delay: 4,
            }}
          >
            🚗
          </motion.div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your
              <span className="block bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                Parking Experience?
              </span>
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
              Join thousands of drivers and parking space owners who've discovered the easiest way to park
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Secure & Safe</h3>
                <p className="text-slate-300">Verified listings with 24/7 support and secure payments</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Instant Booking</h3>
                <p className="text-slate-300">Book in seconds and get instant confirmation</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Best Prices</h3>
                <p className="text-slate-300">Save up to 70% compared to traditional parking</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                onClick={() => navigate(createPageUrl("Browse"))}
                size="lg"
                className="h-14 px-8 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-lg font-semibold shadow-2xl"
              >
                Find Parking Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={() => navigate(createPageUrl("AddParkingSpace"))}
                size="lg"
                variant="outline"
                className="h-14 px-8 bg-white/10 hover:bg-white/20 text-white border-white/30 text-lg font-semibold backdrop-blur-lg"
              >
                List Your Space
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <FilterDialog
        open={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        setFilters={setFilters}
      />
    </div>
  );
}
