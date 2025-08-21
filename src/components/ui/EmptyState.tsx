import { Button } from "antd";
import { Search, Building, MessageSquare } from "lucide-react";

interface EmptyStateProps {
  type?: "search" | "company" | "reviews" | "no-results";
  title?: string;
  description?: string;
  action?: {
    text: string;
    onClick: () => void;
  };
}

export function EmptyState({
  type = "search",
  title,
  description,
  action,
}: EmptyStateProps) {
  const getConfig = () => {
    switch (type) {
      case "search":
        return {
          icon: <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />,
          title: title || "Start Your Search",
          description:
            description ||
            "Search for companies to view their Trustpilot reviews and ratings.",
        };
      case "company":
        return {
          icon: <Building className="w-16 h-16 text-gray-300 mx-auto mb-4" />,
          title: title || "Select a Company",
          description:
            description ||
            "Choose a company from the search results to view their reviews.",
        };
      case "reviews":
        return {
          icon: (
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          ),
          title: title || "No Reviews Found",
          description:
            description ||
            "This company doesn't have any reviews yet or they couldn't be loaded.",
        };
      case "no-results":
        return {
          icon: <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />,
          title: title || "No Results Found",
          description:
            description ||
            "We couldn't find any companies matching your search. Try different keywords.",
        };
      default:
        return {
          icon: null,
          title: title || "No Data",
          description: description || "No data available.",
        };
    }
  };

  const config = getConfig();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {config.icon}
      <h3 className="text-lg font-medium text-gray-900 mb-2">{config.title}</h3>
      <p className="text-gray-500 mb-6 max-w-md">{config.description}</p>
      {action && (
        <Button type="primary" onClick={action.onClick}>
          {action.text}
        </Button>
      )}
    </div>
  );
}
