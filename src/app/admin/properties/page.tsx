"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import apiClient from "@/lib/axiosClient";
import { formatFullPrice } from "@/utils/format";
import type { Property, Pagination as PaginationType } from "@/types";

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [pagination, setPagination] = useState<PaginationType | null>(null);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Property | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchProperties = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get("/properties", { params: { page, limit: 10 } });
      setProperties(res.data.data.properties);
      setPagination(res.data.data.pagination);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load properties");
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  async function handleDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await apiClient.delete(`/properties/${deleteTarget._id}`);
      toast.success("Property deleted");
      setDeleteTarget(null);
      fetchProperties();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete property");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-medium text-ink-900">Properties</h1>
          <p className="text-sm text-ink-400">Manage every listing on the site.</p>
        </div>
        <Link href="/admin/properties/new">
          <Button>
            <Plus className="h-4 w-4" /> Add Property
          </Button>
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-ink-100 bg-white">
        {isLoading ? (
          <FullPageSpinner />
        ) : properties.length === 0 ? (
          <EmptyState
            title="No properties yet"
            description="Add your first listing to get started."
            action={
              <Link href="/admin/properties/new">
                <Button>
                  <Plus className="h-4 w-4" /> Add Property
                </Button>
              </Link>
            }
          />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink-100 bg-ink-50 text-xs uppercase text-ink-400">
              <tr>
                <th className="px-5 py-3 font-medium">Property</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Agent</th>
                <th className="px-5 py-3 font-medium">Views</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => {
                const thumb = property.images.find((i) => i.isFeatured) || property.images[0];
                return (
                  <tr key={property._id} className="border-b border-ink-50 last:border-0">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-md bg-ink-50">
                          {thumb && (
                            <Image src={thumb.url} alt="" fill sizes="56px" className="object-cover" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-ink-800">{property.title}</p>
                          <p className="text-xs text-ink-400">
                            {property.location.city}, {property.location.state}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-medium text-ink-800">
                      {formatFullPrice(property.price)}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={property.status} />
                    </td>
                    <td className="px-5 py-3 text-ink-600">{property.agent?.name}</td>
                    <td className="px-5 py-3 text-ink-600">{property.views}</td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/properties/${property._id}/edit`}>
                          <button className="rounded-md p-2 text-ink-400 hover:bg-ink-50 hover:text-ink-800">
                            <Pencil className="h-4 w-4" />
                          </button>
                        </Link>
                        <button
                          onClick={() => setDeleteTarget(property)}
                          className="rounded-md p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="mt-6">
          <Pagination page={page} totalPages={pagination.totalPages} onPageChange={setPage} />
        </div>
      )}

      <ConfirmDeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
        title="Delete property?"
        description={`This will permanently remove "${deleteTarget?.title}". This can't be undone.`}
      />
    </div>
  );
}
