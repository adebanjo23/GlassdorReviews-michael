import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { Company, SearchHistory } from "../types";

interface SearchState {
  // Current search state
  query: string;
  selectedCompany: Company | null;
  searchHistory: SearchHistory[];

  // UI state
  isSearchFocused: boolean;
  showHistory: boolean;

  // Actions
  setQuery: (query: string) => void;
  setSelectedCompany: (company: Company | null) => void;
  addToHistory: (query: string, resultsCount: number) => void;
  clearHistory: () => void;
  setSearchFocused: (focused: boolean) => void;
  setShowHistory: (show: boolean) => void;
  resetSearch: () => void;
}

export const useSearchStore = create<SearchState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        query: "",
        selectedCompany: null,
        searchHistory: [],
        isSearchFocused: false,
        showHistory: false,

        // Actions
        setQuery: (query) => set({ query }),

        setSelectedCompany: (company) => set({ selectedCompany: company }),

        addToHistory: (query, resultsCount) => {
          const state = get();
          const existingIndex = state.searchHistory.findIndex(
            (item) => item.query.toLowerCase() === query.toLowerCase()
          );

          const newHistoryItem: SearchHistory = {
            id: Date.now().toString(),
            query,
            timestamp: new Date(),
            resultsCount,
          };

          let newHistory = [...state.searchHistory];

          if (existingIndex >= 0) {
            // Update existing entry
            newHistory[existingIndex] = newHistoryItem;
          } else {
            // Add new entry and keep only last 10
            newHistory.unshift(newHistoryItem);
            newHistory = newHistory.slice(0, 10);
          }

          set({ searchHistory: newHistory });
        },

        clearHistory: () => set({ searchHistory: [] }),

        setSearchFocused: (focused) => set({ isSearchFocused: focused }),

        setShowHistory: (show) => set({ showHistory: show }),

        resetSearch: () =>
          set({
            query: "",
            selectedCompany: null,
            isSearchFocused: false,
            showHistory: false,
          }),
      }),
      {
        name: "search-store",
        partialize: (state) => ({
          searchHistory: state.searchHistory,
        }),
      }
    ),
    {
      name: "search-store",
    }
  )
);
