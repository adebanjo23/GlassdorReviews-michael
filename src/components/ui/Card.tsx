import { Card as AntdCard } from "antd";
import type { CardProps as AntdCardProps } from "antd";
import { cn } from "../../utils/cn";

interface CardProps extends AntdCardProps {
  hover?: boolean;
  loading?: boolean;
}

export function Card({
  children,
  className,
  hover = false,
  loading = false,
  ...props
}: CardProps) {
  return (
    <AntdCard
      className={cn(
        "shadow-sm border border-gray-200 w-full h-full",
        hover && "card-hover cursor-pointer",
        loading && "opacity-60",
        className
      )}
      loading={loading}
      bodyStyle={{ padding: 0, height: "100%" }}
      {...props}
    >
      {children}
    </AntdCard>
  );
}
