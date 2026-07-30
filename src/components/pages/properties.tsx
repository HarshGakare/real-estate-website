"use client";

import SectionAnimation from "@/components/animation/sectionanimation";
import PropertyFilters from "@/components/property/PropertyFilters";
import PropertyGrid from "@/components/property/PropertyGrid";
import Pagination from "@/components/ui/Pagination";
import type { Property, PropertySearchFilters, Pagination as PaginationType } from "@/types";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState, useCallback } from "react";
import apiClient from "@/lib/axiosClient";


export default function Properties (){
      const [filters, setFilters] = useState<PropertySearchFilters>({
        sortBy: "newest",
        page: 1,
        limit: 9,
      });

        const [properties, setProperties] = useState<Property[]>([]);
        const [pagination, setPagination] = useState<PaginationType | null>(null);
        const [isLoading, setIsLoading] = useState(true);

          const debouncedKeyword = useDebounce(filters.keyword, 400);
  const debouncedCity = useDebounce(filters.city, 400);

  const fetchProperties = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = { ...filters, keyword: debouncedKeyword, city: debouncedCity };
      const res = await apiClient.get("/properties/search", { params });
      setProperties(res.data.data.properties);
      setPagination(res.data.data.pagination);
    } catch {
      setProperties([]);
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    debouncedKeyword,
    debouncedCity,
    filters.propertyType,
    filters.status,
    filters.minPrice,
    filters.maxPrice,
    filters.bedrooms,
    filters.bathrooms,
    filters.kitchen,
    filters.minArea,
    filters.maxArea,
    filters.sortBy,
    filters.page,
  ]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

    return(
         <div className="flex flex-col">
            <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
                <SectionAnimation initialY={100}>
                <PropertyFilters filters={filters} onChange={(f) => setFilters(f)} />
                  </SectionAnimation>
        
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm text-ink-400">
                    {pagination ? `${pagination.total} properties found` : "Loading..."}
                  </p>
                </div>
        
                <div className="mt-6">
                  <PropertyGrid properties={properties} isLoading={isLoading} />
                </div>
        
                {pagination && (
                  <div className="mt-10">
                    <Pagination
                      page={pagination.page}
                      totalPages={pagination.totalPages}
                      onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
                    />
                  </div>
                )}
              </main>
              </div>
    )
}