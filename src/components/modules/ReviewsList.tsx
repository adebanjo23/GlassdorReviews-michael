import { Alert, Empty, Pagination } from "antd";
import { ReviewCard } from "./ReviewCard";
import { Skeleton } from "../ui";
import { useCompanyReviews } from "../../core/queries";
import { useSearchStore } from "../../store/searchStore";
import { useReviewsStore } from "../../store/reviewsStore";
import type { Review } from "../../types";

export function ReviewsList() {
  const selectedCompany = useSearchStore((state) => state.selectedCompany);
  const { currentPage, setCurrentPage } = useReviewsStore();

  const {
    data: reviewsData,
    isLoading,
    error,
    isError,
  } = useCompanyReviews(
    {
      companyDomain: selectedCompany?.domain || "",
      page: currentPage,
    },
    !!selectedCompany?.domain
  );

  if (!selectedCompany) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <Empty
          description="Select a company to view reviews"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4">
        <Alert
          message="Error Loading Reviews"
          description={
            error instanceof Error
              ? error.message
              : "Failed to load reviews. Please try again."
          }
          type="error"
          showIcon
        />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-48" />
        ))}
      </div>
    );
  }

  const { reviews, totalReviews, totalPages } = reviewsData || {
    reviews: [],
    totalReviews: 0,
    totalPages: 0,
  };

  if (reviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <Empty
          description="No reviews found for this company"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Reviews Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          Reviews for {selectedCompany.name}
        </h2>
        <span className="text-sm text-gray-500">
          {totalReviews.toLocaleString()} reviews
        </span>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review: Review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center pt-6">
          <Pagination
            current={currentPage}
            total={totalReviews}
            pageSize={10}
            onChange={setCurrentPage}
            showSizeChanger={false}
            showQuickJumper
            showTotal={(total, range) =>
              `${range[0]}-${range[1]} of ${total} reviews`
            }
          />
        </div>
      )}
    </div>
  );
}
