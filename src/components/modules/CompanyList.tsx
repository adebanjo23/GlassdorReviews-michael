import { Empty, Alert } from "antd";
import { CompanyCard } from "./CompanyCard";
import { LoadingState } from "../ui";
import { useSearchStore } from "../../store/searchStore";
import { useCompanySearch } from "../../core/queries";
import type { Company } from "../../types";

export function CompanyList() {
  const query = useSearchStore((state) => state.query);
  const selectedCompany = useSearchStore((state) => state.selectedCompany);

  const {
    data: searchData,
    isLoading,
    error,
    isError,
  } = useCompanySearch(
    {
      query: query.trim(),
      page: 1,
    },
    !!query.trim()
  );

  // Don't show anything if no query
  if (!query.trim()) {
    return null;
  }

  if (isLoading) {
    return <LoadingState type="company" count={4} />;
  }

  if (isError) {
    return (
      <Alert
        message="Search Error"
        description={
          error instanceof Error
            ? error.message
            : "Failed to search companies. Please try again."
        }
        type="error"
        showIcon
        className="mb-4"
      />
    );
  }

  const companies = searchData?.companies || [];

  if (companies.length === 0) {
    return (
      <div className="text-center py-12">
        <Empty
          description="No companies found"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
        <p className="text-gray-500 mt-2">
          Try searching with different keywords
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Search Results</h2>
        <span className="text-sm text-gray-500">
          {companies.length} of {searchData?.totalCompanies || 0} companies
          found
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {companies.map((company: Company) => (
          <CompanyCard
            key={company.id}
            company={company}
            isSelected={selectedCompany?.id === company.id}
          />
        ))}
      </div>
    </div>
  );
}
