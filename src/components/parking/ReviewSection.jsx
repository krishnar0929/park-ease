import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, ThumbsUp, User } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";

export default function ReviewSection({ parkingSpaceId, parkingSpaceTitle }) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: reviews, isLoading } = useQuery({
    queryKey: ['reviews', parkingSpaceId],
    queryFn: () => base44.entities.Review.filter({ parking_space_id: parkingSpaceId }, '-created_date'),
    initialData: [],
  });

  const { data: userBookings } = useQuery({
    queryKey: ['userBookings', user?.id, parkingSpaceId],
    queryFn: () => base44.entities.Booking.filter({ 
      customer_id: user?.id, 
      parking_space_id: parkingSpaceId,
      status: 'completed'
    }),
    enabled: !!user?.id,
    initialData: [],
  });

  const { data: userReview } = useQuery({
    queryKey: ['userReview', user?.id, parkingSpaceId],
    queryFn: async () => {
      const reviews = await base44.entities.Review.filter({ 
        customer_id: user?.id, 
        parking_space_id: parkingSpaceId
      });
      return reviews[0];
    },
    enabled: !!user?.id,
  });

  const createReviewMutation = useMutation({
    mutationFn: async (reviewData) => {
      return await base44.entities.Review.create(reviewData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      queryClient.invalidateQueries({ queryKey: ['userReview'] });
      setShowReviewForm(false);
      setRating(0);
      setComment("");
      setError("");
    },
  });

  const handleSubmitReview = () => {
    if (!user) {
      base44.auth.redirectToLogin();
      return;
    }

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }

    const reviewData = {
      parking_space_id: parkingSpaceId,
      parking_space_title: parkingSpaceTitle,
      customer_id: user.id,
      customer_name: user.full_name,
      customer_email: user.email,
      rating: rating,
      comment: comment,
    };

    createReviewMutation.mutate(reviewData);
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const canReview = user && userBookings?.length > 0 && !userReview;

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-slate-300'
        }`}
      />
    ));
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">Reviews</CardTitle>
            {reviews.length > 0 && (
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  <span className="text-2xl font-bold">{averageRating}</span>
                </div>
                <span className="text-slate-600">({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})</span>
              </div>
            )}
          </div>
          {canReview && !showReviewForm && (
            <Button
              onClick={() => setShowReviewForm(true)}
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
            >
              Write a Review
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {showReviewForm && (
          <Card className="bg-gradient-to-br from-blue-50 to-teal-50 border-2 border-blue-200">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4">Rate your experience</h3>
              
              <div className="flex items-center gap-2 mb-4">
                {Array(5).fill(0).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setRating(index + 1)}
                    onMouseEnter={() => setHoveredRating(index + 1)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 cursor-pointer ${
                        index < (hoveredRating || rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-2 font-semibold text-slate-700">
                    {rating} {rating === 1 ? 'star' : 'stars'}
                  </span>
                )}
              </div>

              <Textarea
                placeholder="Share your experience with this parking space..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="mb-4 h-32 bg-white"
              />

              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowReviewForm(false);
                    setRating(0);
                    setComment("");
                    setError("");
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitReview}
                  disabled={createReviewMutation.isPending}
                  className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                >
                  {createReviewMutation.isPending ? "Submitting..." : "Submit Review"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {userReview && (
          <Alert className="bg-green-50 border-green-200">
            <AlertDescription className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-green-600 text-green-600" />
              You've already reviewed this parking space
            </AlertDescription>
          </Alert>
        )}

        {!canReview && !userReview && user && (
          <Alert>
            <AlertDescription>
              You need to complete a booking at this parking space before you can leave a review.
            </AlertDescription>
          </Alert>
        )}

        <Separator />

        {isLoading ? (
          <div className="text-center py-8 text-slate-600">Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600">No reviews yet. Be the first to review!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="pb-6 border-b border-slate-100 last:border-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-slate-900">{review.customer_name}</h4>
                        <p className="text-sm text-slate-500">
                          {format(new Date(review.created_date), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-slate-700 leading-relaxed">{review.comment}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}