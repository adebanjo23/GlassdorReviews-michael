import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { SortOption, FilterOption } from "../types";

interface ReviewsState {
  // Filter and sort state
  sortBy: SortOption;
  filters: FilterOption;
  showFilters: boolean;

  // Pagination state
  currentPage: number;

  // UI state
  viewMode: "card" | "list";
  expandedReviews: Set<string>;

  // Actions
  setSortBy: (sort: SortOption) => void;
  setFilters: (filters: FilterOption) => void;
  toggleFilters: () => void;
  setCurrentPage: (page: number) => void;
  setViewMode: (mode: "card" | "list") => void;
  toggleReviewExpanded: (reviewId: string) => void;
  resetFilters: () => void;
  resetReviewsState: () => void;
}

const initialFilters: FilterOption = {
  rating: undefined,
  dateRange: undefined,
};

export const useReviewsStore = create<ReviewsState>()(
  devtools(
    (set, get) => ({
      // Initial state
      sortBy: "date",
      filters: initialFilters,
      showFilters: false,
      currentPage: 1,
      viewMode: "card",
      expandedReviews: new Set(),

      // Actions
      setSortBy: (sortBy) => set({ sortBy, currentPage: 1 }),

      setFilters: (filters) =>
        set({
          filters: { ...get().filters, ...filters },
          currentPage: 1,
        }),

      toggleFilters: () =>
        set((state) => ({
          showFilters: !state.showFilters,
        })),

      setCurrentPage: (currentPage) => set({ currentPage }),

      setViewMode: (viewMode) => set({ viewMode }),

      toggleReviewExpanded: (reviewId) =>
        set((state) => {
          const newExpanded = new Set(state.expandedReviews);
          if (newExpanded.has(reviewId)) {
            newExpanded.delete(reviewId);
          } else {
            newExpanded.add(reviewId);
          }
          return { expandedReviews: newExpanded };
        }),

      resetFilters: () =>
        set({
          filters: initialFilters,
          sortBy: "date",
          currentPage: 1,
        }),

      resetReviewsState: () =>
        set({
          sortBy: "date",
          filters: initialFilters,
          showFilters: false,
          currentPage: 1,
          viewMode: "card",
          expandedReviews: new Set(),
        }),
    }),
    {
      name: "reviews-store",
    }
  )
);
