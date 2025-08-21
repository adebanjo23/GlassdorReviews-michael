// API Response Types that match the actual Trustpilot API structure

export interface Category {
  id: string;
  name: string;
}

export interface ApiCompany {
  categories: Category[];
  company_id: string;
  country: string;
  domain: string;
  email: string;
  logo: string;
  name: string;
  phone: string;
  rating: number;
  review_count: number;
  trust_score: number;
  website: string;
}

export interface CompanySearchData {
  companies: ApiCompany[];
  total_companies: number;
}

export interface CompanySearchParameters {
  query: string;
  locale: string;
  min_rating: string;
  min_review_count: string;
  page: string;
}

export interface CompanySearchResponse {
  data: CompanySearchData;
  parameters: CompanySearchParameters;
  request_id: string;
  status: string;
}

// Request parameter types
export interface CompanySearchParams {
  query: string;
  page?: number;
  minRating?: string;
  minReviewCount?: string;
  locale?: string;
}

// Review-related types (placeholder for future use)
export interface CompanyReviewsParams {
  companyDomain: string;
  datePosted?: string;
  locale?: string;
  page?: number;
}

export interface CompanyReviewsResponse {
  // This will be defined when we get the actual review response structure
  data: Record<string, unknown>;
  status: string;
  request_id: string;
}

// Internal Company type for UI components
export interface Company {
  id: string;
  name: string;
  domain: string;
  email?: string;
  logo?: string;
  phone?: string;
  rating: number;
  reviewCount: number;
  trustScore: number;
  website?: string;
  categories?: string[];
  location?: {
    country: string;
    city?: string;
  };
  description?: string; // Not provided by API, might be added later
}

// Processed search response for internal use
export interface ProcessedCompanySearchResponse {
  companies: Company[];
  totalCompanies: number;
  requestId: string;
}
