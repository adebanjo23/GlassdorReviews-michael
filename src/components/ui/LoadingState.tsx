import { Skeleton as AntdSkeleton } from "antd";
import { Card } from "./Card";

interface LoadingStateProps {
  type?: "search" | "company" | "reviews";
  count?: number;
}

export function LoadingState({
  type = "search",
  count = 3,
}: LoadingStateProps) {
  if (type === "search") {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center space-x-4">
              <AntdSkeleton.Avatar size="large" />
              <div className="flex-1 space-y-2">
                <AntdSkeleton.Input style={{ width: "60%" }} active />
                <AntdSkeleton.Input style={{ width: "40%" }} active />
              </div>
              <div className="space-y-2">
                <AntdSkeleton.Input style={{ width: 80 }} active />
                <AntdSkeleton.Input style={{ width: 60 }} active />
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (type === "company") {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: count }).map((_, index) => (
          <Card key={index} className="p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <AntdSkeleton.Input style={{ width: "50%" }} active />
                <AntdSkeleton.Input style={{ width: 60 }} active />
              </div>
              <AntdSkeleton.Input style={{ width: "70%" }} active />
              <div className="flex items-center space-x-4">
                <AntdSkeleton.Input style={{ width: 80 }} active />
                <AntdSkeleton.Input style={{ width: 100 }} active />
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (type === "reviews") {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, index) => (
          <Card key={index} className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AntdSkeleton.Avatar />
                  <div className="space-y-1">
                    <AntdSkeleton.Input style={{ width: 120 }} active />
                    <AntdSkeleton.Input style={{ width: 80 }} active />
                  </div>
                </div>
                <AntdSkeleton.Input style={{ width: 100 }} active />
              </div>
              <AntdSkeleton.Input style={{ width: "80%" }} active />
              <div className="space-y-2">
                <AntdSkeleton.Input active />
                <AntdSkeleton.Input style={{ width: "90%" }} active />
                <AntdSkeleton.Input style={{ width: "60%" }} active />
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return <AntdSkeleton active />;
}
