"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Trash2, Mail, Phone, ShieldCheck } from "lucide-react";
import Select from "@/components/ui/Select";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import apiClient from "@/lib/axiosClient";
import type { Lead, Pagination as PaginationType } from "@/types";

const statusStyles: Record<Lead["status"], string> = {
  new: "bg-brass-400 text-ink-900",
  contacted: "bg-ink-100 text-ink-600",
  converted: "bg-green-100 text-green-700",
  closed: "bg-ink-800 text-white",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationType | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Lead | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get("/leads", {
        params: { page, limit: 10, status: statusFilter || undefined },
      });
      setLeads(res.data.data.leads);
      setPagination(res.data.data.pagination);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load leads");
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  async function updateStatus(id: string, status: Lead["status"]) {
    try {
      await apiClient.patch(`/leads/${id}`, { status });
      setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, status } : l)));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await apiClient.delete(`/leads/${deleteTarget._id}`);
      toast.success("Lead deleted");
      setDeleteTarget(null);
      fetchLeads();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete lead");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-medium text-ink-900">Leads</h1>
          <p className="text-sm text-ink-400">OTP-verified leads from the 5-minute popup.</p>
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
          <option value="converted">Converted</option>
          <option value="closed">Closed</option>
        </Select>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-ink-100 bg-white">
        {isLoading ? (
          <FullPageSpinner />
        ) : leads.length === 0 ? (
          <EmptyState title="No leads yet" description="Verified leads will show up here." />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink-100 bg-ink-50 text-xs uppercase text-ink-400">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Property</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead._id} className="border-b border-ink-50 last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <p className="font-medium text-ink-800">{lead.name}</p>
                      {lead.isPhoneVerified && (
                        <ShieldCheck
                          className="h-3.5 w-3.5 text-green-600"
                          aria-label="Phone verified"
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-600">
                    <p className="flex items-center gap-1.5 text-xs">
                      <Mail className="h-3.5 w-3.5" /> {lead.email}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs">
                      <Phone className="h-3.5 w-3.5" /> {lead.phone}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <Link
                      href={`/properties/${lead.property?.slug}`}
                      className="text-ink-600 hover:underline"
                    >
                      {lead.property?.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3">
                    <Select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead._id, e.target.value as Lead["status"])}
                      className="w-36"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                      <option value="closed">Closed</option>
                    </Select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => setDeleteTarget(lead)}
                      className="rounded-md p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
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
        title="Delete lead?"
        description="This will permanently remove this lead. This can't be undone."
      />
    </div>
  );
}
