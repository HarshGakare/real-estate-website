import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";
import type { AgentSummary } from "@/types";

export default function AgentCard({ agent }: { agent: AgentSummary }) {
  return (
    <Link
      href={`/agents/${agent._id}`}
      className="space-y-3  hover:shadow-md overflow-hidden"
    >
      <div className="relative h-72 w-full shrink-0 overflow-hidden  bg-ink-50">
        {agent.profileImage?.url && (
          <Image src={agent.profileImage.url} alt={agent.name} fill sizes="256px" className="object-cover object-top" />
        )}
      </div>
      <div className="min-w-0 p-2 space-y-1">
         <p className="truncate text-[12px] text-brass-400 uppercase">Real Estate Agent</p>
        <p className="truncate text-2xl font-medium text-ink-900 BodyText">{agent.name}</p>
      </div>
      <div className="flex justify-between p-2">
         <Link
        href={`tel:${agent.phone}`}
        className="flex items-center justify-center gap-2 rounded-lg border border-ink-400 px-4 py-2.5 text-sm font-medium text-ink-800 hover:bg-ink-100 hover:text-black"
      >
        <Phone className="h-4 w-4 text-nowrap" /> Call Agent
      </Link>
      {agent?.whatsapp && (
              <Link
          href={`https://wa.me/${agent.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg bg-ink-800 px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </Link>)}
      </div>
    </Link>
  );
}
