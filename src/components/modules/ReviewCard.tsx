import { Star, ThumbsUp, ThumbsDown, Verified } from "lucide-react";
import { Card } from "../ui/Card";
import { cn } from "../../utils/cn";
import { formatDistanceToNow } from "date-fns";
import type { Review } from "../../types";

interface ReviewCardProps {
  review: Review;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch {
      return dateString;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={cn(
          "w-4 h-4",
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        )}
      />
    ));
  };

  return (
    <Card
      className={cn("hover:shadow-md transition-all duration-200", className)}
    >
      <div className="p-6 space-y-4">
        {/* Review Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {/* Reviewer Avatar */}
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
              {review.reviewer.name.charAt(0).toUpperCase()}
            </div>

            {/* Reviewer Info */}
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-medium text-gray-900">
                  {review.reviewer.name}
                </h4>
                {review.verified && (
                  <Verified className="w-4 h-4 text-green-500" />
                )}
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>{formatDate(review.datePosted)}</span>
                {review.reviewer.location && (
                  <>
                    <span>•</span>
                    <span>{review.reviewer.location}</span>
                  </>
                )}
                {review.reviewer.reviewCount && (
                  <>
                    <span>•</span>
                    <span>{review.reviewer.reviewCount} reviews</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Rating Stars */}
          <div className="flex items-center space-x-1">
            {renderStars(review.rating)}
          </div>
        </div>

        {/* Review Title */}
        {review.title && (
          <h3 className="text-lg font-semibold text-gray-900 leading-tight">
            {review.title}
          </h3>
        )}

        {/* Review Content */}
        <div className="prose prose-sm max-w-none">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {review.content}
          </p>
        </div>

        {/* Helpful Votes */}
        {review.helpful && (
          <div className="flex items-center space-x-4 pt-2 border-t border-gray-100">
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <ThumbsUp className="w-4 h-4" />
              <span>{review.helpful.yes}</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <ThumbsDown className="w-4 h-4" />
              <span>{review.helpful.no}</span>
            </div>
            <span className="text-xs text-gray-400">Was this helpful?</span>
          </div>
        )}

        {/* Company Response */}
        {review.companyResponse && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm font-medium text-blue-900">
                Company Response
              </span>
              <span className="text-xs text-blue-600">
                {formatDate(review.companyResponse.datePosted)}
              </span>
            </div>
            <p className="text-sm text-blue-800 leading-relaxed">
              {review.companyResponse.content}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
