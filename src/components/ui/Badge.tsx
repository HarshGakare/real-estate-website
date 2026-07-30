import { clsx } from "clsx";
import type { PropertyStatus } from "@/types";

const statusStyles: Record<PropertyStatus, string> = {
  "For Sale": "bg-ink-800 text-white",
  "For Rent": "bg-brass-400 text-ink-900",
  Sold: "bg-ink-100 text-ink-600",
  Rented: "bg-ink-100 text-ink-600",
};

export function StatusBadge({ status }: { status: PropertyStatus }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        statusStyles[status]
      )}
    >
      {status}
    </span>
  );
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-600",
        className
      )}
    >
      {children}
    </span>
  );
}
