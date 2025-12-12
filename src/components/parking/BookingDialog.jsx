
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Calendar, DollarSign, Car } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function BookingDialog({ open, onClose, space }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const [formData, setFormData] = useState({
    start_date: "",
    start_time: "",
    end_date: "",
    end_time: "",
    vehicle_make: "",
    vehicle_model: "",
    vehicle_color: "",
    license_plate: "",
    special_requests: "",
  });

  const [error, setError] = useState("");

  const createBookingMutation = useMutation({
    mutationFn: async (bookingData) => {
      return await base44.entities.Booking.create(bookingData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      onClose();
      navigate(createPageUrl("MyBookings"));
    },
  });

  const calculateTotalPrice = () => {
    if (!formData.start_date || !formData.start_time || !formData.end_date || !formData.end_time) {
      return null;
    }

    const startDateTime = new Date(`${formData.start_date}T${formData.start_time}`);
    const endDateTime = new Date(`${formData.end_date}T${formData.end_time}`);
    
    if (endDateTime <= startDateTime) {
      return null;
    }

    const hours = (endDateTime - startDateTime) / (1000 * 60 * 60);
    return {
      hours: hours.toFixed(1),
      total: (hours * space.price_per_hour).toFixed(2)
    };
  };

  const handleSubmit = async () => {
    setError("");

    if (!user) {
      base44.auth.redirectToLogin(window.location.href);
      return;
    }

    if (!formData.start_date || !formData.start_time || !formData.end_date || !formData.end_time) {
      setError("Please fill in all date and time fields");
      return;
    }

    if (!formData.license_plate) {
      setError("Please provide your license plate number");
      return;
    }

    const calculation = calculateTotalPrice();
    if (!calculation) {
      setError("End date/time must be after start date/time");
      return;
    }

    const startDateTime = new Date(`${formData.start_date}T${formData.start_time}`);
    const endDateTime = new Date(`${formData.end_date}T${formData.end_time}`);

    const bookingData = {
      parking_space_id: space.id,
      parking_space_title: space.title,
      parking_space_address: space.address,
      customer_id: user.id,
      customer_email: user.email,
      customer_name: user.full_name,
      owner_id: space.owner_id,
      owner_email: space.owner_email,
      start_date: startDateTime.toISOString(),
      end_date: endDateTime.toISOString(),
      total_hours: parseFloat(calculation.hours),
      total_price: parseFloat(calculation.total),
      vehicle_info: {
        make: formData.vehicle_make,
        model: formData.vehicle_model,
        color: formData.vehicle_color,
        license_plate: formData.license_plate,
      },
      special_requests: formData.special_requests,
      status: "confirmed"
    };

    createBookingMutation.mutate(bookingData);
  };

  const priceCalculation = calculateTotalPrice();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Book Parking Space</DialogTitle>
          <p className="text-slate-600">{space?.title}</p>
        </DialogHeader>

        {!user && (
          <Alert className="bg-blue-50 border-blue-200">
            <AlertDescription className="flex items-center justify-between">
              <span>Please sign in to book this parking space</span>
              <Button
                size="sm"
                onClick={() => base44.auth.redirectToLogin(window.location.href)}
                className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
              >
                Sign In
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-6 py-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start_date" className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4" />
                Start Date
              </Label>
              <Input
                id="start_date"
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <Label htmlFor="start_time" className="mb-2 block">Start Time</Label>
              <Input
                id="start_time"
                type="time"
                value={formData.start_time}
                onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="end_date" className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4" />
                End Date
              </Label>
              <Input
                id="end_date"
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                min={formData.start_date || new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <Label htmlFor="end_time" className="mb-2 block">End Time</Label>
              <Input
                id="end_time"
                type="time"
                value={formData.end_time}
                onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
              />
            </div>
          </div>

          {/* Price Calculation */}
          {priceCalculation && (
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-4 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-slate-900">Total Price</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-600">{priceCalculation.hours} hours</p>
                  <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    ${priceCalculation.total}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Vehicle Information */}
          <div>
            <Label className="text-base font-semibold mb-3 flex items-center gap-2">
              <Car className="w-5 h-5" />
              Vehicle Information
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="vehicle_make">Make</Label>
                <Input
                  id="vehicle_make"
                  placeholder="e.g., Toyota"
                  value={formData.vehicle_make}
                  onChange={(e) => setFormData({ ...formData, vehicle_make: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="vehicle_model">Model</Label>
                <Input
                  id="vehicle_model"
                  placeholder="e.g., Camry"
                  value={formData.vehicle_model}
                  onChange={(e) => setFormData({ ...formData, vehicle_model: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="vehicle_color">Color</Label>
                <Input
                  id="vehicle_color"
                  placeholder="e.g., Blue"
                  value={formData.vehicle_color}
                  onChange={(e) => setFormData({ ...formData, vehicle_color: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="license_plate">License Plate *</Label>
                <Input
                  id="license_plate"
                  placeholder="ABC-1234"
                  value={formData.license_plate}
                  onChange={(e) => setFormData({ ...formData, license_plate: e.target.value })}
                  className="mt-1"
                  required
                />
              </div>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <Label htmlFor="special_requests">Special Requests (Optional)</Label>
            <Textarea
              id="special_requests"
              placeholder="Any special requests or requirements..."
              value={formData.special_requests}
              onChange={(e) => setFormData({ ...formData, special_requests: e.target.value })}
              className="mt-1 h-24"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={createBookingMutation.isPending || !user}
            className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
          >
            {createBookingMutation.isPending ? "Creating Booking..." : "Confirm Booking"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
