"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import AgentForm from "@/components/admin/AgentForm";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import apiClient from "@/lib/axiosClient";
import type { Agent } from "@/types";

export default function EditAgentPage() {
  const params = useParams<{ id: string }>();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get(`/agents/${params.id}`)
      .then((res) => setAgent(res.data.data.agent))
      .catch((error) => toast.error(error instanceof Error ? error.message : "Failed to load agent"))
      .finally(() => setIsLoading(false));
  }, [params.id]);

  if (isLoading) return <FullPageSpinner />;
  if (!agent) return <EmptyState title="Agent not found" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-medium text-ink-900">Edit Agent</h1>
      <p className="text-sm text-ink-400">{agent.name}</p>
      <div className="mt-6">
        <AgentForm agent={agent} />
      </div>
    </div>
  );
}
