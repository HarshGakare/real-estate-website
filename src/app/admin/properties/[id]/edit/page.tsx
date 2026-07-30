"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import PropertyForm from "@/components/admin/PropertyForm";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import apiClient from "@/lib/axiosClient";
import type { Property } from "@/types";

export default function EditPropertyPage() {
  const params = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get(`/properties/${params.id}`)
      .then((res) => setProperty(res.data.data))
      .catch((error) => toast.error(error instanceof Error ? error.message : "Failed to load property"))
      .finally(() => setIsLoading(false));
  }, [params.id]);

  if (isLoading) return <FullPageSpinner />;
  if (!property) return <EmptyState title="Property not found" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-medium text-ink-900">Edit Property</h1>
      <p className="text-sm text-ink-400">{property.title}</p>
      <div className="mt-6">
        <PropertyForm property={property} />
      </div>
    </div>
  );
}
