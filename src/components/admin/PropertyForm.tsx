"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import ImageUploader, { type UploadedImage } from "@/components/admin/ImageUploader";
import apiClient from "@/lib/axiosClient";
import type { Property, AgentSummary } from "@/types";

const propertyFormSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  description: z.string().trim().min(20, "Description must be at least 20 characters"),
  price: z.coerce.number().positive("Price must be greater than 0"),
  propertyType: z.enum(["House", "Apartment", "Villa", "Condo", "Townhouse", "Land", "Commercial"]),
  status: z.enum(["For Sale", "For Rent", "Sold", "Rented"]),
  bedrooms: z.coerce.number().int().min(0),
  bathrooms: z.coerce.number().int().min(0),
  kitchen: z.coerce.number().int().min(0),
  area: z.coerce.number().positive("Area must be greater than 0"),
  areaUnit: z.enum(["sqft", "sqm"]),
  amenitiesText: z.string().optional(),
  address: z.string().trim().min(1, "Address is required"),
  city: z.string().trim().min(1, "City is required"),
  state: z.string().trim().min(1, "State is required"),
  zipCode: z.string().trim().min(1, "Zip code is required"),
  country: z.string().trim().min(1, "Country is required"),
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
  agent: z.string().min(1, "Please select an agent"),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
});

type PropertyFormValues = z.infer<typeof propertyFormSchema>;

interface PropertyFormProps {
  property?: Property;
}

export default function PropertyForm({ property }: PropertyFormProps) {
  const router = useRouter();
  const isEditing = !!property;
  const [agents, setAgents] = useState<AgentSummary[]>([]);
  const [images, setImages] = useState<UploadedImage[]>(property?.images || []);

  useEffect(() => {
    apiClient
      .get("/agents")
      .then((res) => setAgents(res.data.data))
      .catch(() => toast.error("Failed to load agents"));
  }, []);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: property
      ? {
          title: property.title,
          description: property.description,
          price: property.price,
          propertyType: property.propertyType,
          status: property.status,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          kitchen: property.kitchen,
          area: property.area,
          areaUnit: property.areaUnit,
          amenitiesText: property.amenities.join(", "),
          address: property.location.address,
          city: property.location.city,
          state: property.location.state,
          zipCode: property.location.zipCode,
          country: property.location.country,
          latitude: property.location.latitude,
          longitude: property.location.longitude,
          agent: property.agent._id,
          isFeatured: property.isFeatured,
          isPublished: property.isPublished,
        }
      : {
          status: "For Sale",
          areaUnit: "sqft",
          bedrooms: 0,
          bathrooms: 0,
          kitchen: 0,
          isFeatured: false,
          isPublished: true,
        },
  });

  async function onSubmit(values: PropertyFormValues) {
    if (images.length === 0) {
      toast.error("Please upload at least one photo");
      return;
    }

    const payload = {
      title: values.title,
      description: values.description,
      price: values.price,
      propertyType: values.propertyType,
      status: values.status,
      bedrooms: values.bedrooms,
      bathrooms: values.bathrooms,
      kitchen: values.kitchen,
      area: values.area,
      areaUnit: values.areaUnit,
      amenities: (values.amenitiesText || "")
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
      images,
      location: {
        address: values.address,
        city: values.city,
        state: values.state,
        zipCode: values.zipCode,
        country: values.country,
        latitude: values.latitude,
        longitude: values.longitude,
      },
      agent: values.agent,
      isFeatured: values.isFeatured,
      isPublished: values.isPublished,
    };

    try {
      if (isEditing) {
        await apiClient.put(`/properties/${property._id}`, payload);
        toast.success("Property updated");
      } else {
        await apiClient.post("/properties", payload);
        toast.success("Property created");
      }
      router.push("/admin/properties");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save property");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Basic Information</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input label="Title" {...register("title")} error={errors.title?.message} />
          </div>
          <div className="sm:col-span-2">
            <Textarea
              label="Description"
              rows={5}
              {...register("description")}
              error={errors.description?.message}
            />
          </div>
          <Input
            label="Price (USD)"
            type="number"
            {...register("price")}
            error={errors.price?.message}
          />
          <Controller
            control={control}
            name="agent"
            render={({ field }) => (
              <Select label="Agent" {...field} error={errors.agent?.message}>
                <option value="">Select an agent</option>
                {agents.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.name}
                  </option>
                ))}
              </Select>
            )}
          />
          <Controller
            control={control}
            name="propertyType"
            render={({ field }) => (
              <Select label="Property Type" {...field}>
                {["House", "Apartment", "Villa", "Condo", "Townhouse", "Land", "Commercial"].map(
                  (t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  )
                )}
              </Select>
            )}
          />
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <Select label="Status" {...field}>
                {["For Sale", "For Rent", "Sold", "Rented"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            )}
          />
        </div>
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Specifications</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Input
            label="Bedrooms"
            type="number"
            {...register("bedrooms")}
            error={errors.bedrooms?.message}
          />
          <Input
            label="Bathrooms"
            type="number"
            {...register("bathrooms")}
            error={errors.bathrooms?.message}
          />
          <Input
            label="Kitchen"
            type="number"
            {...register("kitchen")}
            error={errors.kitchen?.message}
          />
          <Input label="Area" type="number" {...register("area")} error={errors.area?.message} />
          <Controller
            control={control}
            name="areaUnit"
            render={({ field }) => (
              <Select label="Area Unit" {...field}>
                <option value="sqft">sq ft</option>
                <option value="sqm">sq m</option>
              </Select>
            )}
          />
          <div className="col-span-2 sm:col-span-3">
            <Input
              label="Amenities (comma-separated)"
              placeholder="Pool, Garage, Garden, Balcony"
              {...register("amenitiesText")}
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Location</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input label="Address" {...register("address")} error={errors.address?.message} />
          </div>
          <Input label="City" {...register("city")} error={errors.city?.message} />
          <Input label="State" {...register("state")} error={errors.state?.message} />
          <Input label="Zip Code" {...register("zipCode")} error={errors.zipCode?.message} />
          <Input label="Country" {...register("country")} error={errors.country?.message} />
          <Input
            label="Latitude"
            type="number"
            step="any"
            {...register("latitude")}
            error={errors.latitude?.message}
          />
          <Input
            label="Longitude"
            type="number"
            step="any"
            {...register("longitude")}
            error={errors.longitude?.message}
          />
        </div>
        <p className="mt-2 text-xs text-ink-400">
          Tip: right-click a location on Google Maps and copy the coordinates shown at the top of
          the menu.
        </p>
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Photos</h2>
        <div className="mt-4">
          <ImageUploader images={images} onChange={setImages} />
        </div>
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Visibility</h2>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-2 text-sm text-ink-800">
            <input type="checkbox" {...register("isFeatured")} className="h-4 w-4 rounded" />
            Feature this property on the homepage
          </label>
          <label className="flex items-center gap-2 text-sm text-ink-800">
            <input type="checkbox" {...register("isPublished")} className="h-4 w-4 rounded" />
            Published (visible to the public)
          </label>
        </div>
      </section>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={() => router.push("/admin/properties")}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {isEditing ? "Save Changes" : "Create Property"}
        </Button>
      </div>
    </form>
  );
}
