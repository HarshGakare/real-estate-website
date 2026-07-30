"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Trash2, Mail, Phone } from "lucide-react";
import Select from "@/components/ui/Select";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import apiClient from "@/lib/axiosClient";
import type { Inquiry, Pagination as PaginationType } from "@/types";

const statusStyles: Record<Inquiry["status"], string> = {
  new: "bg-brass-400 text-ink-900",
  contacted: "bg-ink-100 text-ink-600",
  closed: "bg-ink-800 text-white",
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [pagination, setPagination] = useState<PaginationType | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Inquiry | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchInquiries = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get("/inquiries", {
        params: { page, limit: 10, status: statusFilter || undefined },
      });
      setInquiries(res.data.data.inquiries);
      setPagination(res.data.data.pagination);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load inquiries");
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  async function updateStatus(id: string, status: Inquiry["status"]) {
    try {
      await apiClient.patch(`/inquiries/${id}`, { status });
      setInquiries((prev) => prev.map((i) => (i._id === id ? { ...i, status } : i)));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await apiClient.delete(`/inquiries/${deleteTarget._id}`);
      toast.success("Inquiry deleted");
      setDeleteTarget(null);
      fetchInquiries();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete inquiry");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-medium text-ink-900">Inquiries</h1>
          <p className="text-sm text-ink-400">Messages submitted from property pages.</p>
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="w-40"
        >
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
        </Select>
      </div>

      <div className="mt-6 space-y-3">
        {isLoading ? (
          <FullPageSpinner />
        ) : inquiries.length === 0 ? (
          <EmptyState title="No inquiries yet" description="Submissions will show up here." />
        ) : (
          inquiries.map((inquiry) => (
            <div key={inquiry._id} className="rounded-xl border border-ink-100 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-ink-800">{inquiry.name}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyles[inquiry.status]}`}
                    >
                      {inquiry.status}
                    </span>
                  </div>
                  <Link
                    href={`/properties/${inquiry.property?.slug}`}
                    className="text-sm text-ink-600 hover:underline"
                  >
                    {inquiry.property?.title}
                  </Link>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-ink-400">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5" /> {inquiry.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" /> {inquiry.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Select
                    value={inquiry.status}
                    onChange={(e) => updateStatus(inquiry._id, e.target.value as Inquiry["status"])}
                    className="w-36"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </Select>
                  <button
                    onClick={() => setDeleteTarget(inquiry)}
                    className="rounded-md p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-3 rounded-lg bg-ink-50 p-3 text-sm text-ink-600">{inquiry.message}</p>
            </div>
          ))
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
        title="Delete inquiry?"
        description="This will permanently remove this inquiry. This can't be undone."
      />
    </div>
  );
}
