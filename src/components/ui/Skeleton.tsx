import { Skeleton as AntdSkeleton } from "antd";
import type { SkeletonProps as AntdSkeletonProps } from "antd";
import { cn } from "../../utils/cn";

interface SkeletonProps extends AntdSkeletonProps {
  variant?: "card" | "list" | "text" | "avatar";
  lines?: number;
}

export function Skeleton({
  className,
  variant = "text",
  lines = 3,
  ...props
}: SkeletonProps) {
  const renderSkeleton = () => {
    switch (variant) {
      case "card":
        return (
          <div className={cn("space-y-3", className)}>
            <AntdSkeleton.Image className="w-full h-48" />
            <AntdSkeleton
              active
              paragraph={{ rows: 2 }}
              title={{ width: "60%" }}
              {...props}
            />
          </div>
        );

      case "list":
        return (
          <div className={cn("space-y-4", className)}>
            {Array.from({ length: lines }).map((_, index) => (
              <div key={index} className="flex space-x-3">
                <AntdSkeleton.Avatar size="large" />
                <div className="flex-1">
                  <AntdSkeleton
                    active
                    paragraph={{ rows: 1 }}
                    title={{ width: "40%" }}
                    {...props}
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case "avatar":
        return (
          <AntdSkeleton.Avatar className={className} size="large" {...props} />
        );

      default:
        return (
          <AntdSkeleton
            className={className}
            active
            paragraph={{ rows: lines }}
            {...props}
          />
        );
    }
  };

  return renderSkeleton();
}
