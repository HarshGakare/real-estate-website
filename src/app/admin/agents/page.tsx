"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Mail, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import apiClient from "@/lib/axiosClient";
import type { Agent } from "@/types";

export default function AdminAgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Agent | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchAgents = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get("/agents", { params: { activeOnly: false } });
      setAgents(res.data.data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load agents");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  async function handleDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await apiClient.delete(`/agents/${deleteTarget._id}`);
      toast.success("Agent deleted");
      setDeleteTarget(null);
      fetchAgents();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete agent");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-medium text-ink-900">Agents</h1>
          <p className="text-sm text-ink-400">Manage the team members listed on properties.</p>
        </div>
        <Link href="/admin/agents/new">
          <Button>
            <Plus className="h-4 w-4" /> Add Agent
          </Button>
        </Link>
      </div>

      <div className="mt-6">
        {isLoading ? (
          <FullPageSpinner />
        ) : agents.length === 0 ? (
          <EmptyState
            title="No agents yet"
            description="Add your first agent so you can assign them to listings."
            action={
              <Link href="/admin/agents/new">
                <Button>
                  <Plus className="h-4 w-4" /> Add Agent
                </Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <div
                key={agent._id}
                className="rounded-xl border border-ink-100 bg-white p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-ink-50">
                    {agent.profileImage?.url && (
                      <Image
                        src={agent.profileImage.url}
                        alt={agent.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink-800">{agent.name}</p>
                    <p className="text-xs text-ink-400">
                      {agent.propertiesCount} listing{agent.propertiesCount === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-1 text-xs text-ink-600">
                  <p className="flex items-center gap-1.5 truncate">
                    <Mail className="h-3.5 w-3.5 shrink-0" /> {agent.email}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 shrink-0" /> {agent.phone}
                  </p>
                </div>

                <div className="mt-4 flex justify-end gap-2 border-t border-ink-50 pt-3">
                  <Link href={`/admin/agents/${agent._id}/edit`}>
                    <button className="rounded-md p-2 text-ink-400 hover:bg-ink-50 hover:text-ink-800">
                      <Pencil className="h-4 w-4" />
                    </button>
                  </Link>
                  <button
                    onClick={() => setDeleteTarget(agent)}
                    className="rounded-md p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
        title="Delete agent?"
        description={`This will permanently remove "${deleteTarget?.name}". Agents with active listings can't be deleted.`}
      />
    </div>
  );
}
