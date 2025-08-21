import { Input } from "antd";
import { SearchOutlined, LoadingOutlined } from "@ant-design/icons";
import { useSearchStore } from "../../store/searchStore";
import { cn } from "../../utils/cn";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  loading?: boolean;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  onSearch,
  loading = false,
  placeholder = "Search for companies...",
  className,
}: SearchBarProps) {
  const { query, setQuery, isSearchFocused, setSearchFocused } =
    useSearchStore();

  const handleSearch = (value: string) => {
    setQuery(value);
    onSearch?.(value);
  };

  const handleFocus = () => {
    setSearchFocused(true);
  };

  const handleBlur = () => {
    setSearchFocused(false);
  };

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>
      <Input.Search
        size="large"
        placeholder={placeholder}
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onSearch={handleSearch}
        loading={loading}
        prefix={loading ? <LoadingOutlined /> : <SearchOutlined />}
        className={cn(
          "shadow-sm transition-all duration-200",
          isSearchFocused && "shadow-md ring-2 ring-blue-500 ring-opacity-50"
        )}
        style={{
          borderRadius: "8px",
        }}
        enterButton={
          <div className="bg-blue-600 hover:bg-blue-700 transition-colors">
            Search
          </div>
        }
      />
    </div>
  );
}
