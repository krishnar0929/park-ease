
import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Star,
  Shield,
  Zap,
  Car,
  Clock,
  DollarSign,
  Check,
  ArrowLeft,
  Calendar,
  MessageCircle,
  CheckCircle, // Added CheckCircle import
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import BookingDialog from "../components/parking/BookingDialog";
import ReviewSection from "../components/parking/ReviewSection";
import AvailabilityCalendar from "../components/parking/AvailabilityCalendar";
import { Skeleton } from "@/components/ui/skeleton";
import ParkingSpace3DView from "../components/parking/ParkingSpace3DView";

export default function ParkingSpaceDetails() {
  const navigate = useNavigate();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  
  const urlParams = new URLSearchParams(window.location.search);
  const spaceId = urlParams.get('id');

  const { data: space, isLoading } = useQuery({
    queryKey: ['parkingSpace', spaceId],
    queryFn: async () => {
      const spaces = await base44.entities.ParkingSpace.filter({ id: spaceId });
      return spaces[0];
    },
    enabled: !!spaceId,
  });

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const spaceTypeColors = {
    outdoor: "bg-amber-100 text-amber-800",
    covered: "bg-blue-100 text-blue-800",
    garage: "bg-purple-100 text-purple-800",
    underground: "bg-slate-100 text-slate-800",
  };

  // Added cancellationPolicies object
  const cancellationPolicies = {
    flexible: "Free cancellation up to 24 hours before check-in",
    moderate: "Free cancellation up to 5 days before check-in",
    strict: "50% refund up to 7 days before check-in"
  };

  const amenitiesList = [
    { key: 'covered', label: 'Covered Parking', icon: Car },
    { key: 'security_cameras', label: 'Security Cameras', icon: Shield },
    { key: 'security_guard', label: '24/7 Security Guard', icon: Shield },
    { key: 'gated_entry', label: 'Gated Entry', icon: Shield },
    { key: 'lighting', label: 'Well Lit', icon: Zap },
    { key: 'electric_charging', label: 'EV Charging Station', icon: Zap },
    { key: 'valet_service', label: 'Valet Service', icon: Car },
    { key: 'car_wash', label: 'Car Wash Available', icon: Car },
    { key: 'wheelchair_accessible', label: 'Wheelchair Accessible', icon: Check },
  ];

  const getPhotos = () => {
    if (space?.photos && space.photos.length > 0) {
      return space.photos;
    }
    return ["https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=1200&q=80"];
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-10 w-32 mb-6" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-96 w-full rounded-2xl" />
              <Skeleton className="h-32 w-full" />
            </div>
            <Skeleton className="h-96 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!space) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Parking space not found</h2>
          <Button onClick={() => navigate(createPageUrl("Browse"))}>
            Browse Available Spaces
          </Button>
        </div>
      </div>
    );
  }

  const isOwner = user?.id === space.owner_id;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-6">
        <Button
          variant="ghost"
          onClick={() => navigate(createPageUrl("Browse"))}
          className="mb-6 hover:bg-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Browse
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Photo Gallery */}
            <Card className="overflow-hidden border-0 shadow-lg">
              <div className="relative h-96">
                <img
                  src={getPhotos()[selectedPhoto]}
                  alt={space.title}
                  className="w-full h-full object-cover"
                />
                <Badge 
                  className={`absolute top-4 right-4 ${spaceTypeColors[space.space_type]} border-0 shadow-lg font-semibold text-sm`}
                >
                  {space.space_type}
                </Badge>
                {space.rating > 0 && (
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">{space.rating.toFixed(1)}</span>
                  </div>
                )}
              </div>
              {getPhotos().length > 1 && (
                <div className="p-4 bg-white">
                  <div className="flex gap-3 overflow-x-auto">
                    {getPhotos().map((photo, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedPhoto(index)}
                        className={`relative flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${
                          selectedPhoto === index ? 'border-blue-600 scale-105' : 'border-transparent'
                        }`}
                      >
                        <img src={photo} alt={`Photo ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* 3D Virtual Preview */}
            <ParkingSpace3DView spaceType={space?.space_type} />

            {/* Details */}
            <Card className="p-6 border-0 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-3">{space.title}</h1>
                  <div className="flex items-start gap-2 text-slate-600">
                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <p className="text-base">{space.address}, {space.city}, {space.state} {space.zip_code}</p>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-3">Description</h2>
                <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {space.description || "No description provided."}
                </p>
              </div>

              <Separator className="my-6" />

              {/* Pricing */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Pricing</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-4 rounded-xl">
                    <p className="text-sm text-slate-600 mb-1">Hourly Rate</p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                      ${space.price_per_hour}
                    </p>
                  </div>
                  {space.price_per_day && (
                    <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-4 rounded-xl">
                      <p className="text-sm text-slate-600 mb-1">Daily Rate</p>
                      <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                        ${space.price_per_day}
                      </p>
                    </div>
                  )}
                  {space.price_per_month && (
                    <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-4 rounded-xl">
                      <p className="text-sm text-slate-600 mb-1">Monthly Rate</p>
                      <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                        ${space.price_per_month}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Amenities */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Amenities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {amenitiesList.map((amenity) => {
                    const hasAmenity = space.amenities?.[amenity.key];
                    return (
                      <div
                        key={amenity.key}
                        className={`flex items-center gap-3 p-3 rounded-lg ${
                          hasAmenity ? 'bg-green-50 text-green-800' : 'bg-slate-50 text-slate-400'
                        }`}
                      >
                        <amenity.icon className="w-5 h-5" />
                        <span className="font-medium">{amenity.label}</span>
                        {hasAmenity && <Check className="w-5 h-5 ml-auto" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Additional Info */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Vehicle Size</p>
                  <p className="font-semibold text-slate-900 capitalize">{space.vehicle_size}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Availability</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-green-600" />
                    <p className="font-semibold text-slate-900">{space.availability === '24/7' ? '24/7 Available' : space.availability}</p>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Safety & Insurance */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Safety & Insurance</h2>
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-green-900 mb-1">$1M Liability Coverage</h3>
                      <p className="text-sm text-green-800">
                        Every booking is covered by our comprehensive insurance policy. In the unlikely event of damage or theft while parked, you're protected up to $1,000,000.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p><strong>24/7 Emergency Support:</strong> Call our hotline anytime at 1-800-PARKEASE</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p><strong>Verified Owners:</strong> All space owners are background-checked and verified</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p><strong>Secure Payment:</strong> Your payment info is encrypted and never shared</p>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Cancellation Policy */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-3">Cancellation Policy</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="font-semibold text-blue-900 mb-2 capitalize">{space.cancellation_policy || 'moderate'} Cancellation</p>
                  <p className="text-sm text-blue-800">
                    {cancellationPolicies[space.cancellation_policy || 'moderate']}
                  </p>
                </div>
              </div>

              {space.house_rules && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 mb-3">House Rules</h2>
                    <p className="text-slate-700 whitespace-pre-wrap">{space.house_rules}</p>
                  </div>
                </>
              )}

              {space.emergency_contact && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 mb-3">Emergency Contact</h2>
                    <p className="text-slate-700">{space.emergency_contact}</p>
                  </div>
                </>
              )}
            </Card>

            {/* Availability Calendar */}
            <AvailabilityCalendar parkingSpaceId={spaceId} />

            {/* Reviews Section */}
            <ReviewSection 
              parkingSpaceId={spaceId} 
              parkingSpaceTitle={space?.title}
            />
          </div>

          {/* Booking Card */}
          <div>
            <Card className="p-6 border-0 shadow-xl sticky top-6">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    ${space.price_per_hour}
                  </span>
                  <span className="text-slate-600">/ hour</span>
                </div>
                {space.total_bookings > 0 && (
                  <p className="text-sm text-slate-600">
                    {space.total_bookings} successful {space.total_bookings === 1 ? 'booking' : 'bookings'}
                  </p>
                )}
              </div>

              <Separator className="my-6" />

              {isOwner ? (
                <div className="space-y-3">
                  <p className="text-center text-slate-600 mb-4">This is your listing</p>
                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                    onClick={() => navigate(createPageUrl("MyListings"))}
                  >
                    Manage Listing
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-lg font-semibold shadow-lg"
                    onClick={() => setShowBooking(true)}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Book Now
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contact Owner
                  </Button>
                </div>
              )}

              <Separator className="my-6" />

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span className="text-slate-700">$1M insurance coverage</span> {/* Updated text */}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span className="text-slate-700">Flexible cancellation</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Check className="w-5 h-5 text-teal-600" />
                  <span className="text-slate-700">Verified listing</span>
                </div>
                {/* Added new item */}
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-5 h-5 text-purple-600" />
                  <span className="text-slate-700">24/7 support</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <BookingDialog
        open={showBooking}
        onClose={() => setShowBooking(false)}
        space={space}
      />
    </div>
  );
}
