import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MapPin, Calendar, DollarSign, Car, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function MyBookings() {
  const navigate = useNavigate();
  
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: myBookings, isLoading } = useQuery({
    queryKey: ['myBookings', user?.id],
    queryFn: () => base44.entities.Booking.filter({ customer_id: user?.id }, '-created_date'),
    enabled: !!user?.id,
    initialData: [],
  });

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    active: "bg-blue-100 text-blue-800",
    completed: "bg-slate-100 text-slate-800",
    cancelled: "bg-red-100 text-red-800",
  };

  const upcomingBookings = myBookings.filter(
    (b) => ['pending', 'confirmed'].includes(b.status)
  );
  const activeBookings = myBookings.filter((b) => b.status === 'active');
  const pastBookings = myBookings.filter((b) =>
    ['completed', 'cancelled'].includes(b.status)
  );

  const BookingCard = ({ booking }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-teal-50 pb-4">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl font-bold text-slate-900 mb-2">
                {booking.parking_space_title}
              </CardTitle>
              <div className="flex items-start gap-2 text-slate-600">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{booking.parking_space_address}</p>
              </div>
            </div>
            <Badge className={`${statusColors[booking.status]} border-0 font-semibold`}>
              {booking.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-600">Start Date</p>
                <p className="font-semibold text-slate-900">
                  {format(new Date(booking.start_date), 'MMM d, yyyy')}
                </p>
                <p className="text-xs text-slate-600">
                  {format(new Date(booking.start_date), 'h:mm a')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="text-xs text-slate-600">End Date</p>
                <p className="font-semibold text-slate-900">
                  {format(new Date(booking.end_date), 'MMM d, yyyy')}
                </p>
                <p className="text-xs text-slate-600">
                  {format(new Date(booking.end_date), 'h:mm a')}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-slate-900">
                {booking.total_hours} hours
              </span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                ${booking.total_price?.toFixed(2)}
              </span>
            </div>
          </div>

          {booking.vehicle_info && (
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg mb-4">
              <Car className="w-5 h-5 text-slate-600" />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {booking.vehicle_info.make} {booking.vehicle_info.model}
                </p>
                <p className="text-xs text-slate-600">
                  {booking.vehicle_info.color} • {booking.vehicle_info.license_plate}
                </p>
              </div>
            </div>
          )}

          {booking.special_requests && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg mb-4">
              <p className="text-xs font-semibold text-amber-900 mb-1">Special Requests</p>
              <p className="text-sm text-amber-800">{booking.special_requests}</p>
            </div>
          )}

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              View Details
            </Button>
            {['pending', 'confirmed'].includes(booking.status) && (
              <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700">
                Cancel Booking
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">My Bookings</h1>
          <p className="text-slate-600">View and manage your parking reservations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                {myBookings.length}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Upcoming</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {upcomingBookings.length}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Active</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {activeBookings.length}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Spent</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                ${myBookings.reduce((sum, b) => sum + (b.total_price || 0), 0).toFixed(2)}
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="upcoming">Upcoming ({upcomingBookings.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({activeBookings.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({pastBookings.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            {isLoading ? (
              <div className="grid gap-6">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-64 w-full rounded-2xl" />
                ))}
              </div>
            ) : upcomingBookings.length === 0 ? (
              <Card className="p-12 text-center border-0 shadow-lg bg-white">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">No upcoming bookings</h3>
                <p className="text-slate-600 mb-6">Book a parking space to get started</p>
                <Button 
                  onClick={() => navigate(createPageUrl("Browse"))}
                  className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                >
                  Browse Parking Spaces
                </Button>
              </Card>
            ) : (
              <div className="grid gap-6">
                {upcomingBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            {activeBookings.length === 0 ? (
              <Card className="p-12 text-center border-0 shadow-lg bg-white">
                <p className="text-slate-600">No active bookings</p>
              </Card>
            ) : (
              <div className="grid gap-6">
                {activeBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            {pastBookings.length === 0 ? (
              <Card className="p-12 text-center border-0 shadow-lg bg-white">
                <p className="text-slate-600">No past bookings</p>
              </Card>
            ) : (
              <div className="grid gap-6">
                {pastBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}