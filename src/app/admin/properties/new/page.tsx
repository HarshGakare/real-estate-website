import PropertyForm from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-medium text-ink-900">Add Property</h1>
      <p className="text-sm text-ink-400">Create a new listing.</p>
      <div className="mt-6">
        <PropertyForm />
      </div>
    </div>
  );
}
