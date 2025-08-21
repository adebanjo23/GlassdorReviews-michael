import { Star, MapPin, Users } from "lucide-react";
import { Card } from "../ui/Card";
import { useSearchStore } from "../../store/searchStore";
import { cn } from "../../utils/cn";
import type { Company } from "../../types";

interface CompanyCardProps {
  company: Company;
  onSelect?: (company: Company) => void;
  isSelected?: boolean;
}

export function CompanyCard({
  company,
  onSelect,
  isSelected,
}: CompanyCardProps) {
  const { selectedCompany, setSelectedCompany } = useSearchStore();
  const selected = isSelected || selectedCompany?.id === company.id;

  const handleClick = () => {
    setSelectedCompany(company);
    onSelect?.(company);
  };

  const formatReviewCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <Card
      hover
      className={cn(
        "transition-all duration-200 border-2",
        selected
          ? "border-blue-500 bg-blue-50 shadow-md"
          : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
      )}
      onClick={handleClick}
    >
      <div className="p-4 space-y-3">
        {/* Company Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {company.name}
            </h3>
            <p className="text-sm text-gray-500 truncate">{company.domain}</p>
          </div>
          {company.logo && (
            <img
              src={company.logo}
              alt={`${company.name} logo`}
              className="w-12 h-12 rounded-lg object-cover ml-3"
            />
          )}
        </div>

        {/* Company Stats */}
        <div className="flex items-center space-x-4 text-sm">
          {/* Rating */}
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="font-medium text-gray-900">
              {company.rating.toFixed(1)}
            </span>
          </div>

          {/* Review Count */}
          <div className="flex items-center space-x-1 text-gray-600">
            <Users className="w-4 h-4" />
            <span>{formatReviewCount(company.reviewCount)} reviews</span>
          </div>

          {/* Location */}
          {company.location && (
            <div className="flex items-center space-x-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span className="truncate">
                {company.location.city
                  ? `${company.location.city}, ${company.location.country}`
                  : company.location.country}
              </span>
            </div>
          )}
        </div>

        {/* Description */}
        {company.description && (
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {company.description}
          </p>
        )}

        {/* Categories */}
        {company.categories && company.categories.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {company.categories.slice(0, 3).map((category, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
              >
                {category}
              </span>
            ))}
            {company.categories.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                +{company.categories.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
