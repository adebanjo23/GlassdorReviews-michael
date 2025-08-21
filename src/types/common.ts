// Common types used throughout the application

export interface LoadingState {
  isLoading: boolean;
  error?: string | null;
}

export interface PaginationState {
  page: number;
  totalPages: number;
  hasMore: boolean;
}

// Form types
export interface SearchFormData {
  query: string;
  minRating?: string;
  minReviewCount?: string;
}

// UI Component Props
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Filter and Sort options
export type SortOption = "date" | "rating" | "helpful";
export type FilterOption = {
  rating?: number[];
  dateRange?: {
    start: Date;
    end: Date;
  };
};

export interface SearchHistory {
  id: string;
  query: string;
  timestamp: Date;
  resultsCount: number;
}
