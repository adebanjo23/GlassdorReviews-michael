import { Empty, Alert } from "antd";
import { CompanyCard } from "./CompanyCard";
import { Skeleton } from "../ui/Skeleton";
import { useSearchStore } from "../../store/searchStore";
import type { Company } from "../../types";

interface CompanyListProps {
  companies: Company[];
  loading?: boolean;
  error?: string | null;
  onCompanySelect?: (company: Company) => void;
}

export function CompanyList({
  companies,
  loading = false,
  error,
  onCompanySelect,
}: CompanyListProps) {
  const { setSelectedCompany } = useSearchStore();

  const handleCompanySelect = (company: Company) => {
    setSelectedCompany(company);
    onCompanySelect?.(company);
  };

  // Loading state
  if (loading) {
    return (
      <div className="space-y-4">
        <div className="text-sm text-gray-600 mb-4">Searching companies...</div>
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-32 rounded-lg" />
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <Alert
        message="Search Error"
        description={error}
        type="error"
        showIcon
        className="mb-6"
      />
    );
  }

  // Empty state
  if (!companies || companies.length === 0) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <div className="text-gray-500">
            <p className="text-base mb-2">No companies found</p>
            <p className="text-sm">
              Try searching with different keywords or check your spelling
            </p>
          </div>
        }
      />
    );
  }

  // Results
  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600 mb-4">
        Found {companies.length} {companies.length === 1 ? "company" : "companies"}
      </div>
      <div className="grid gap-4">
        {companies.map((company) => (
          <CompanyCard
            key={company.id}
            company={company}
            onSelect={handleCompanySelect}
          />
        ))}
      </div>
    </div>
  );
}
