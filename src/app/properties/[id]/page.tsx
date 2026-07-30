"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Bed, Bath, ChefHat, Ruler, MapPin, Eye, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyMap from "@/components/property/PropertyMapLoader";
import SimilarProperties from "@/components/property/SimilarProperties";
import ContactAgentForm from "@/components/forms/ContactAgentForm";
import LeadCapturePopup from "@/components/forms/LeadCapturePopup";
import AgentContactButtons from "@/components/agent/AgentContactButtons";
import { StatusBadge } from "@/components/ui/Badge";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import apiClient from "@/lib/axiosClient";
import { formatFullPrice, formatArea } from "@/utils/format";
import type { Property } from "@/types";

export default function PropertyDetailsPage() {
  const params = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    apiClient
      .get(`/properties/${params.id}`)
      .then((res) => {
        if (!cancelled) setProperty(res.data.data);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <FullPageSpinner />
        <Footer />
      </div>
    );
  }

  if (notFound || !property) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="mx-auto max-w-7xl flex-1 px-6 py-16">
          <EmptyState title="Property not found" description="This listing may have been removed or sold." />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col ">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
        <div className="mb-2 flex items-center gap-2">
          <StatusBadge status={property.status} />
          <span className="flex items-center gap-1 text-xs text-ink-400">
            <Eye className="h-3.5 w-3.5" /> {property.views} views
          </span>
        </div>

        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-medium text-ink-900 TagTextBold">{property.title}</h1>
            <p className="mt-1 flex items-center gap-1 text-ink-400">
              <MapPin className="h-4 w-4" />
              {property.location.address}, {property.location.city}, {property.location.state}{" "}
              {property.location.zipCode}
            </p>
          </div>
          <p className="font-display text-3xl font-medium text-ink-900">
            {formatFullPrice(property.price)}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PropertyGallery images={property.images} title={property.title} />

            <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl border border-ink-100 p-5 sm:grid-cols-4">
              <Spec icon={Bed} label="Bedrooms" value={property.bedrooms} />
              <Spec icon={Bath} label="Bathrooms" value={property.bathrooms} />
              <Spec icon={ChefHat} label="Kitchen" value={property.kitchen} />
              <Spec icon={Ruler} label="Area" value={formatArea(property.area, property.areaUnit)} />
            </div>

            <section className="mt-8">
              <h2 className="font-display text-2xl font-medium text-ink-900">Description</h2>
              <p className="mt-3 whitespace-pre-line text-ink-600">{property.description}</p>
            </section>


            <section className="mt-8">
              <h2 className="font-display text-2xl font-medium text-ink-900">Location</h2>
              <div className="mt-3">
                <PropertyMap
                  latitude={property.location.latitude}
                  longitude={property.location.longitude}
                  title={property.title}
                  address={property.location.address}
                />
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border border-ink-100 p-5">
              <h3 className="font-display text-lg font-medium text-ink-900">Listing Agent</h3>
              <p className="mt-2 font-semibold text-ink-800">{property.agent.name}</p>
              <p className="text-sm text-ink-400">{property.agent.email}</p>
              <div className="mt-4">
                <AgentContactButtons agent={property.agent} />
              </div>
            </div>

            <ContactAgentForm propertyId={property._id} />
          </aside>
        </div>

        <SimilarProperties propertyId={property._id} />
      </main>

      <Footer />
      <LeadCapturePopup propertyId={property._id} />
    </div>
  );
}

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Bed;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <Icon className="h-5 w-5 text-brass-500" />
      <span className="mt-1.5 font-semibold text-ink-900">{value}</span>
      <span className="text-xs text-ink-400">{label}</span>
    </div>
  );
}
