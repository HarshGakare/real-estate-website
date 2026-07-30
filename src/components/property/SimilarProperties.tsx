"use client";

import { useEffect, useState } from "react";
import apiClient from "@/lib/axiosClient";
import PropertyCard from "./PropertyCard";
import { PropertyCardSkeleton } from "@/components/ui/Loading";
import type { Property } from "@/types";

export default function SimilarProperties({ propertyId }: { propertyId: string }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    apiClient
      .get(`/properties/${propertyId}/similar`)
      .then((res) => {
        if (!cancelled) setProperties(res.data.data);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [propertyId]);

  if (!isLoading && properties.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="font-display text-2xl font-medium text-ink-900">Similar Properties</h2>
      <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} />)
          : properties.map((p) => <PropertyCard key={p._id} property={p} />)}
      </div>
    </section>
  );
}
