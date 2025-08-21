// Data transformation utilities to convert API responses to internal types

import type { ApiCompany, Company } from "../types/api";

/**
 * Transform API company data to internal Company type
 */
export function transformApiCompany(apiCompany: ApiCompany): Company {
  return {
    id: apiCompany.company_id,
    name: apiCompany.name,
    domain: apiCompany.domain,
    email: apiCompany.email,
    logo: apiCompany.logo,
    phone: apiCompany.phone,
    rating: apiCompany.rating,
    reviewCount: apiCompany.review_count,
    trustScore: apiCompany.trust_score,
    website: apiCompany.website,
    categories: apiCompany.categories.map((cat) => cat.name),
    location: {
      country: apiCompany.country,
    },
  };
}

/**
 * Transform array of API companies to internal Company types
 */
export function transformApiCompanies(apiCompanies: ApiCompany[]): Company[] {
  return apiCompanies.map(transformApiCompany);
}
