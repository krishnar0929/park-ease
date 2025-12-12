
import React from "react";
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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Shield } from "lucide-react"; // Added Shield icon import

export default function FilterDialog({ open, onClose, filters, setFilters }) {
  const handleReset = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      spaceType: "all",
      vehicleSize: "all",
      insured: false, // Added insured filter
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
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Filter Parking Spaces</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Price Range */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Price Range (per hour)</Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minPrice" className="text-sm text-slate-600">Min Price ($)</Label>
                <Input
                  id="minPrice"
                  type="number"
                  placeholder="0"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="maxPrice" className="text-sm text-slate-600">Max Price ($)</Label>
                <Input
                  id="maxPrice"
                  type="number"
                  placeholder="100"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Space Type */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Space Type</Label>
            <Select value={filters.spaceType} onValueChange={(value) => setFilters({ ...filters, spaceType: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select space type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="outdoor">Outdoor</SelectItem>
                <SelectItem value="covered">Covered</SelectItem>
                <SelectItem value="garage">Garage</SelectItem>
                <SelectItem value="underground">Underground</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Vehicle Size */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Vehicle Size</Label>
            <Select value={filters.vehicleSize} onValueChange={(value) => setFilters({ ...filters, vehicleSize: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select vehicle size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sizes</SelectItem>
                <SelectItem value="compact">Compact</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="suv">SUV</SelectItem>
                <SelectItem value="truck">Truck</SelectItem>
                <SelectItem value="any">Any Size</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Amenities */}
          <div>
            <Label className="text-base font-semibold mb-4 block">Amenities & Features</Label> {/* Updated label */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 border-2 border-green-200"> {/* Added specific styling */}
                <Checkbox
                  id="insured"
                  checked={filters.insured}
                  onCheckedChange={(checked) => setFilters({ ...filters, insured: checked })}
                />
                <Label htmlFor="insured" className="text-sm font-semibold cursor-pointer text-green-900 flex items-center gap-2">
                  <Shield className="w-4 h-4" /> {/* Added Shield icon */}
                  $1M Insurance Coverage
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="covered"
                  checked={filters.covered}
                  onCheckedChange={(checked) => setFilters({ ...filters, covered: checked })}
                />
                <Label htmlFor="covered" className="text-sm font-medium cursor-pointer">
                  Covered Parking
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="security_cameras"
                  checked={filters.security_cameras}
                  onCheckedChange={(checked) => setFilters({ ...filters, security_cameras: checked })}
                />
                <Label htmlFor="security_cameras" className="text-sm font-medium cursor-pointer">
                  Security Cameras
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="security_guard"
                  checked={filters.security_guard}
                  onCheckedChange={(checked) => setFilters({ ...filters, security_guard: checked })}
                />
                <Label htmlFor="security_guard" className="text-sm font-medium cursor-pointer">
                  24/7 Security Guard
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="gated_entry"
                  checked={filters.gated_entry}
                  onCheckedChange={(checked) => setFilters({ ...filters, gated_entry: checked })}
                />
                <Label htmlFor="gated_entry" className="text-sm font-medium cursor-pointer">
                  Gated Entry
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="lighting"
                  checked={filters.lighting}
                  onCheckedChange={(checked) => setFilters({ ...filters, lighting: checked })}
                />
                <Label htmlFor="lighting" className="text-sm font-medium cursor-pointer">
                  Well Lit
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="electric_charging"
                  checked={filters.electric_charging}
                  onCheckedChange={(checked) => setFilters({ ...filters, electric_charging: checked })}
                />
                <Label htmlFor="electric_charging" className="text-sm font-medium cursor-pointer">
                  EV Charging
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="valet_service"
                  checked={filters.valet_service}
                  onCheckedChange={(checked) => setFilters({ ...filters, valet_service: checked })}
                />
                <Label htmlFor="valet_service" className="text-sm font-medium cursor-pointer">
                  Valet Service
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="car_wash"
                  checked={filters.car_wash}
                  onCheckedChange={(checked) => setFilters({ ...filters, car_wash: checked })}
                />
                <Label htmlFor="car_wash" className="text-sm font-medium cursor-pointer">
                  Car Wash Available
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="wheelchair_accessible"
                  checked={filters.wheelchair_accessible}
                  onCheckedChange={(checked) => setFilters({ ...filters, wheelchair_accessible: checked })}
                />
                <Label htmlFor="wheelchair_accessible" className="text-sm font-medium cursor-pointer">
                  Wheelchair Accessible
                </Label>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-3">
          <Button variant="outline" onClick={handleReset}>
            Reset Filters
          </Button>
          <Button 
            onClick={onClose}
            className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
          >
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
