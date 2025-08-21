import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { trustpilotApi } from "../core/api";
import type { CompanySearchParams, CompanyReviewsParams } from "../types";

// Query Keys
export const QUERY_KEYS = {
  COMPANIES: ["companies"] as const,
  COMPANY_SEARCH: (params: CompanySearchParams) =>
    ["companies", "search", params] as const,
  COMPANY_REVIEWS: (domain: string) =>
    ["companies", domain, "reviews"] as const,
  COMPANY_REVIEWS_WITH_PARAMS: (params: CompanyReviewsParams) =>
    ["companies", params.companyDomain, "reviews", params] as const,
};

// Hooks for Company Search
export function useCompanySearch(params: CompanySearchParams, enabled = true) {
  return useQuery({
    queryKey: QUERY_KEYS.COMPANY_SEARCH(params),
    queryFn: () => trustpilotApi.searchCompanies(params),
    enabled: enabled && !!params.query.trim(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// Hook for Company Reviews
export function useCompanyReviews(
  params: CompanyReviewsParams,
  enabled = true
) {
  return useQuery({
    queryKey: QUERY_KEYS.COMPANY_REVIEWS_WITH_PARAMS(params),
    queryFn: () => trustpilotApi.getCompanyReviews(params),
    enabled: enabled && !!params.companyDomain,
    staleTime: 1000 * 60 * 2, // 2 minutes for reviews
  });
}

// Mutation for prefetching company reviews
export function usePrefetchCompanyReviews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (domain: string) => {
      await queryClient.prefetchQuery({
        queryKey: QUERY_KEYS.COMPANY_REVIEWS(domain),
        queryFn: () =>
          trustpilotApi.getCompanyReviews({ companyDomain: domain }),
        staleTime: 1000 * 60 * 2,
      });
    },
  });
}

// Utility function to invalidate company-related queries
export function useInvalidateCompanyQueries() {
  const queryClient = useQueryClient();

  return {
    invalidateAllCompanies: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.COMPANIES }),
    invalidateCompanyReviews: (domain: string) =>
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.COMPANY_REVIEWS(domain),
      }),
  };
}
