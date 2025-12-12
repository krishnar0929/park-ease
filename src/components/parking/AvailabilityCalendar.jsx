import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarIcon, X, Check } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isWithinInterval, parseISO, startOfDay } from "date-fns";

export default function AvailabilityCalendar({ parkingSpaceId }) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const { data: bookings, isLoading } = useQuery({
    queryKey: ['spaceBookings', parkingSpaceId],
    queryFn: () => base44.entities.Booking.filter({ 
      parking_space_id: parkingSpaceId,
      status: { $in: ['pending', 'confirmed', 'active'] }
    }),
    initialData: [],
  });

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const isDateBooked = (date) => {
    return bookings.some(booking => {
      const bookingStart = startOfDay(parseISO(booking.start_date));
      const bookingEnd = startOfDay(parseISO(booking.end_date));
      const checkDate = startOfDay(date);
      
      return isWithinInterval(checkDate, { start: bookingStart, end: bookingEnd }) ||
             isSameDay(checkDate, bookingStart) ||
             isSameDay(checkDate, bookingEnd);
    });
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const today = new Date();

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <CalendarIcon className="w-5 h-5" />
          Availability Calendar
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={goToPreviousMonth}
            className="px-4 py-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            ← Previous
          </button>
          <h3 className="text-lg font-semibold">
            {format(currentMonth, 'MMMM yyyy')}
          </h3>
          <button
            onClick={goToNextMonth}
            className="px-4 py-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Next →
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center font-semibold text-sm text-slate-600 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {Array(monthStart.getDay()).fill(null).map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}
          
          {daysInMonth.map(day => {
            const isBooked = isDateBooked(day);
            const isPast = day < startOfDay(today);
            const isToday = isSameDay(day, today);
            
            return (
              <div
                key={day.toString()}
                className={`
                  aspect-square flex flex-col items-center justify-center rounded-lg text-sm
                  ${isToday ? 'ring-2 ring-blue-600' : ''}
                  ${isPast ? 'text-slate-300 bg-slate-50' : ''}
                  ${isBooked && !isPast ? 'bg-red-100 text-red-700' : ''}
                  ${!isBooked && !isPast ? 'bg-green-50 text-green-700' : ''}
                `}
              >
                <span className="font-semibold">{format(day, 'd')}</span>
                {!isPast && (
                  <div className="mt-1">
                    {isBooked ? (
                      <X className="w-3 h-3" />
                    ) : (
                      <Check className="w-3 h-3" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-6 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-50 border border-green-200 rounded" />
            <span className="text-slate-600">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-100 border border-red-200 rounded" />
            <span className="text-slate-600">Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-50 border border-slate-200 rounded" />
            <span className="text-slate-600">Past</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}