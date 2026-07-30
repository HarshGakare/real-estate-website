"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import type { PropertySearchFilters } from "@/types";

interface PropertyFiltersProps {
  filters: PropertySearchFilters;
  onChange: (filters: PropertySearchFilters) => void;
}

const propertyTypes = ["House", "Apartment", "Villa", "Condo", "Townhouse", "Land", "Commercial"];
const statuses = ["For Sale", "For Rent", "Sold", "Rented"];

export default function PropertyFilters({ filters, onChange }: PropertyFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  function update<K extends keyof PropertySearchFilters>(key: K, value: PropertySearchFilters[K]) {
    onChange({ ...filters, [key]: value, page: 1 });
  }

  function clearAll() {
    onChange({ sortBy: "newest", page: 1, limit: filters.limit });
  }

  const activeCount = Object.entries(filters).filter(
    ([key, value]) => !["sortBy", "page", "limit"].includes(key) && value !== undefined && value !== ""
  ).length;

  return (
    <div className="rounded-xl border border-ink-100 bg-white p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input
            placeholder="Search by title, description, or city..."
            className="pl-10"
            value={filters.keyword || ""}
            onChange={(e) => update("keyword", e.target.value || undefined)}
          />
        </div>

        <Select
          value={filters.sortBy || "newest"}
          onChange={(e) => update("sortBy", e.target.value as PropertySearchFilters["sortBy"])}
          className="md:w-56"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </Select>

        <Button
          variant="outline"
          onClick={() => setShowAdvanced((v) => !v)}
          className="shrink-0"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeCount > 0 && (
            <span className="ml-1 rounded-full bg-ink-800 px-1.5 py-0.5 text-xs text-white">
              {activeCount}
            </span>
          )}
        </Button>
      </div>

      {showAdvanced && (
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-ink-100 pt-4 md:grid-cols-4">
          <Input
            placeholder="City"
            value={filters.city || ""}
            onChange={(e) => update("city", e.target.value || undefined)}
          />

          <Select
            value={filters.propertyType || ""}
            onChange={(e) => update("propertyType", (e.target.value || undefined) as PropertySearchFilters["propertyType"])}
          >
            <option value="">Any Type</option>
            {propertyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>

          <Select
            value={filters.status || ""}
            onChange={(e) => update("status", (e.target.value || undefined) as PropertySearchFilters["status"])}
          >
            <option value="">Any Status</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>

          <Select
            value={filters.bedrooms?.toString() || ""}
            onChange={(e) => update("bedrooms", e.target.value ? Number(e.target.value) : undefined)}
          >
            <option value="">Any Bedrooms</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+ beds
              </option>
            ))}
          </Select>

          <Select
            value={filters.bathrooms?.toString() || ""}
            onChange={(e) => update("bathrooms", e.target.value ? Number(e.target.value) : undefined)}
          >
            <option value="">Any Bathrooms</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}+ baths
              </option>
            ))}
          </Select>

          <Select
            value={filters.kitchen?.toString() || ""}
            onChange={(e) => update("kitchen", e.target.value ? Number(e.target.value) : undefined)}
          >
            <option value="">Any Kitchens</option>
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>
                {n}+ kitchens
              </option>
            ))}
          </Select>

          <Input
            type="number"
            placeholder="Min Price"
            value={filters.minPrice ?? ""}
            onChange={(e) => update("minPrice", e.target.value ? Number(e.target.value) : undefined)}
          />

          <Input
            type="number"
            placeholder="Max Price"
            value={filters.maxPrice ?? ""}
            onChange={(e) => update("maxPrice", e.target.value ? Number(e.target.value) : undefined)}
          />

          <Input
            type="number"
            placeholder="Min Area (sqft)"
            value={filters.minArea ?? ""}
            onChange={(e) => update("minArea", e.target.value ? Number(e.target.value) : undefined)}
          />

          <Input
            type="number"
            placeholder="Max Area (sqft)"
            value={filters.maxArea ?? ""}
            onChange={(e) => update("maxArea", e.target.value ? Number(e.target.value) : undefined)}
          />

          {activeCount > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1 text-sm font-medium text-ink-600 hover:text-ink-900"
            >
              <X className="h-3.5 w-3.5" /> Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
