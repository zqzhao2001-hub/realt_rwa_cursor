"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FilterBarProps {
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const sortOptions = [
  { value: "apy-desc", label: "收益最高" },
  { value: "price-asc", label: "价格最低" },
  { value: "progress-desc", label: "最热门" },
  { value: "newest", label: "最新上线" },
];

export default function FilterBar({ sortBy, onSortChange }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="搜索城市或房产名称..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-vibrant-orange/30 focus:border-vibrant-orange transition-all"
        />
      </div>

      <div className="flex items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 text-gray-400" />
        {sortOptions.map((opt) => (
          <Button
            key={opt.value}
            variant={sortBy === opt.value ? "default" : "ghost"}
            size="sm"
            className={
              sortBy === opt.value
                ? "bg-vibrant-orange hover:bg-vibrant-orange-dark text-white"
                : "text-gray-500"
            }
            onClick={() => onSortChange(opt.value)}
          >
            {opt.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
