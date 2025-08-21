import axios from "axios";
import type {
  CompanySearchParams,
  CompanySearchResponse,
  CompanyReviewsParams,
  CompanyReviewsResponse,
  ProcessedCompanySearchResponse,
} from "../types";
import { transformApiCompanies } from "../utils/dataUtils";

// API Configuration
const API_BASE_URL =
  "https://trustpilot-company-and-reviews-data.p.rapidapi.com";
const API_KEY = "d649012257msha3a23f2842d25a8p1b92edjsnf69d751cddbe";
const API_HOST = "trustpilot-company-and-reviews-data.p.rapidapi.com";

// Create axios instance with default headers
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "x-rapidapi-key": API_KEY,
    "x-rapidapi-host": API_HOST,
  },
  timeout: 10000, // 10 seconds timeout
});

// API Service Functions
export const trustpilotApi = {
  /**
   * Search for companies
   */
  searchCompanies: async (
    params: CompanySearchParams
  ): Promise<ProcessedCompanySearchResponse> => {
    const searchParams = new URLSearchParams({
      query: params.query,
      page: params.page?.toString() || "1",
      min_rating: params.minRating || "any",
      min_review_count: params.minReviewCount || "any",
      locale: params.locale || "en-US",
    });

    const response = await apiClient.get<CompanySearchResponse>(
      `/company-search?${searchParams}`
    );

    // Transform API response to internal format
    return {
      companies: transformApiCompanies(response.data.data.companies),
      totalCompanies: response.data.data.total_companies,
      requestId: response.data.request_id,
    };
  },

  /**
   * Get reviews for a specific company
   */
  getCompanyReviews: async (
    params: CompanyReviewsParams
  ): Promise<CompanyReviewsResponse> => {
    const searchParams = new URLSearchParams({
      company_domain: params.companyDomain,
      date_posted: params.datePosted || "any",
      locale: params.locale || "en-US",
    });

    if (params.page) {
      searchParams.append("page", params.page.toString());
    }

    const response = await apiClient.get(`/company-reviews?${searchParams}`);
    return response.data;
  },
};

// Export the configured axios instance for direct use if needed
export { apiClient };
