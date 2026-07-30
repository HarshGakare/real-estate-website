import AgentForm from "@/components/admin/AgentForm";

export default function NewAgentPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-medium text-ink-900">Add Agent</h1>
      <p className="text-sm text-ink-400">Add a new team member.</p>
      <div className="mt-6">
        <AgentForm />
      </div>
    </div>
  );
}
