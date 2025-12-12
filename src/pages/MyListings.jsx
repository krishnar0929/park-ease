import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, MapPin, DollarSign, Edit, Eye } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function MyListings() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: mySpaces, isLoading } = useQuery({
    queryKey: ['myParkingSpaces', user?.id],
    queryFn: () => base44.entities.ParkingSpace.filter({ owner_id: user?.id }, '-created_date'),
    enabled: !!user?.id,
    initialData: [],
  });

  const { data: allBookings } = useQuery({
    queryKey: ['allBookings', user?.id],
    queryFn: () => base44.entities.Booking.filter({ owner_id: user?.id }),
    enabled: !!user?.id,
    initialData: [],
  });

  const spaceTypeColors = {
    outdoor: "bg-amber-100 text-amber-800",
    covered: "bg-blue-100 text-blue-800",
    garage: "bg-purple-100 text-purple-800",
    underground: "bg-slate-100 text-slate-800",
  };

  const statusColors = {
    active: "bg-green-100 text-green-800",
    inactive: "bg-slate-100 text-slate-800",
    booked: "bg-blue-100 text-blue-800",
  };

  const totalRevenue = allBookings.reduce((sum, booking) => sum + (booking.total_price || 0), 0);
  const totalBookings = allBookings.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">My Listings</h1>
            <p className="text-slate-600">Manage your parking spaces</p>
          </div>
          <Button
            onClick={() => navigate(createPageUrl("AddParkingSpace"))}
            className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 shadow-lg"
          >
            <PlusCircle className="w-5 h-5 mr-2" />
            Add New Parking Space
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                {mySpaces.length}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {totalBookings}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                ${totalRevenue.toFixed(2)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Listings */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-64 w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : mySpaces.length === 0 ? (
          <Card className="p-12 text-center border-0 shadow-lg bg-white">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <PlusCircle className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">No listings yet</h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              Start earning by listing your parking space. It only takes a few minutes!
            </p>
            <Button
              onClick={() => navigate(createPageUrl("AddParkingSpace"))}
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
            >
              <PlusCircle className="w-5 h-5 mr-2" />
              Add Your First Parking Space
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mySpaces.map((space) => {
              const spaceBookings = allBookings.filter(b => b.parking_space_id === space.id);
              const spaceRevenue = spaceBookings.reduce((sum, b) => sum + (b.total_price || 0), 0);

              return (
                <motion.div
                  key={space.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white group">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={space.photos?.[0] || "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&q=80"}
                        alt={space.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      <div className="absolute top-4 right-4 flex gap-2">
                        <Badge className={`${spaceTypeColors[space.space_type]} border-0 shadow-lg`}>
                          {space.space_type}
                        </Badge>
                        <Badge className={`${statusColors[space.status]} border-0 shadow-lg`}>
                          {space.status}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="p-5">
                      <h3 className="font-bold text-lg text-slate-900 mb-2 line-clamp-1">
                        {space.title}
                      </h3>
                      
                      <div className="flex items-start gap-2 text-slate-600 mb-4">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <p className="text-sm line-clamp-2">{space.address}, {space.city}</p>
                      </div>

                      <div className="flex items-center gap-4 mb-4 text-sm">
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="font-semibold">${spaceRevenue.toFixed(2)}</span>
                        </div>
                        <div className="text-slate-600">
                          {spaceBookings.length} {spaceBookings.length === 1 ? 'booking' : 'bookings'}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Link to={`${createPageUrl("ParkingSpaceDetails")}?id=${space.id}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </Link>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}