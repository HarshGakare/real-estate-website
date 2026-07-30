import { Phone, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { AgentSummary } from "@/types";

export default function AgentContactButtons({ agent }: { agent: AgentSummary }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <Link
        href={`tel:${agent.phone}`}
        className=" flex items-center justify-center gap-2 rounded-lg bg-ink-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-ink-900"
      >
        <Phone className="h-4 w-4 " /> Call Agent
      </Link>
      {agent.whatsapp && (
        <Link
          href={`https://wa.me/${agent.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </Link>
      )}
    </div>
  );
}
