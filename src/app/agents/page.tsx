"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AgentCard from "@/components/agent/AgentCard";
import { Skeleton } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import apiClient from "@/lib/axiosClient";
import type { AgentSummary } from "@/types";
import SectionAnimation from "@/components/animation/sectionanimation";
import TextAnimation from "@/components/animation/textanimation";

export default function AgentsPage() {
  const [agents, setAgents] = useState<AgentSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get("/agents")
      .then((res) => setAgents(res.data.data))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-12 ">
              <SectionAnimation initialX={-20} delay={0} duration={1.2} amount={0.6}>
              <h1 className="text-2xl text-brass-400 font-semibold uppercase tracking-wider">
                Our Agents
              </h1>
              </SectionAnimation>

<SectionAnimation initialY={20} delay={0.3} duration={1.2} amount={0.6}>
        <p className="mt-2 text-ink-400">
          Every listing is backed by a real person you can call, email, or message directly.
        </p>
        </SectionAnimation>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)
            : agents.map((agent,index) => 
           <SectionAnimation className="border border-brass-200 rounded-xl overflow-hidden "  key={index} initialY={50} delay={0.3*index}>
                              <AgentCard key={agent._id} agent={agent} />
                              </SectionAnimation>
            )}
        </div>

        {!isLoading && agents.length === 0 && (
          <EmptyState title="No agents listed yet" description="Check back soon." />
        )}
      </main>

      <Footer />
    </div>
  );
}
