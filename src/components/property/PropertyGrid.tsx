import PropertyCard from "./PropertyCard";
import { PropertyCardSkeleton } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import type { Property } from "@/types";
import SectionAnimation from "../animation/sectionanimation";

interface PropertyGridProps {
  properties: Property[];
  isLoading: boolean;
}

export default function PropertyGrid({ properties, isLoading }: PropertyGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <EmptyState
        title="No properties match your search"
        description="Try widening your filters — a different price range, property type, or location."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property,index) => (
        <SectionAnimation key={index} initialY={50} delay={0.3 * index} amount={0.1} once={true}>
        <PropertyCard key={property._id} property={property} />
        </SectionAnimation>
      ))}
    </div>
  );
}
