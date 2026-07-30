import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, ChefHat, Ruler, MapPin } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import { formatFullPrice, formatArea } from "@/utils/format";
import type { Property } from "@/types";

export default function PropertyCard({ property }: { property: Property }) {
  const featuredImage =
    property.images.find((img) => img.isFeatured) || property.images[0];

  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block overflow-hidden rounded-xl border border-ink-100 bg-white transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 w-full overflow-hidden bg-ink-50">
        {featuredImage ? (
          <Image
            src={featuredImage.url}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink-400">No image</div>
        )}
        <div className="absolute left-3 top-3 BodyText">
          <StatusBadge status={property.status} />
        </div>
      </div>

      <div className="p-4">
        <p className="font-display text-xl font-medium text-ink-900">
          {formatFullPrice(property.price)}
        </p>
        <h3 className="mt-1 truncate text-md font-semibold text-ink-800 TagTextBold">{property.title}</h3>
        <p className="mt-1 flex items-center gap-1 truncate text-xs text-ink-400 BodyText">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {property.location.city}, {property.location.state}
        </p>

        <div className="mt-3 flex items-center gap-3 border-t border-ink-100 pt-3 text-xs text-ink-600">
          <span className="flex items-center gap-1">
            <Bed className="h-3.5 w-3.5" /> {property.bedrooms}
          </span>
          <span className="flex items-center gap-1">
            <Bath className="h-3.5 w-3.5" /> {property.bathrooms}
          </span>
          <span className="flex items-center gap-1">
            <ChefHat className="h-3.5 w-3.5" /> {property.kitchen}
          </span>
          <span className="flex items-center gap-1">
            <Ruler className="h-3.5 w-3.5" /> {formatArea(property.area, property.areaUnit)}
          </span>
        </div>
      </div>
    </Link>
  );
}
