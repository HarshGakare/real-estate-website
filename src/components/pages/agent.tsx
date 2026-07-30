"use client";

import { useEffect, useState } from "react";
import { Skeleton } from "../ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import apiClient from "@/lib/axiosClient";
import type { AgentSummary } from "@/types";
import AgentCard from "../agent/AgentCard";
import SectionAnimation from "../animation/sectionanimation";
import TextAnimation from "../animation/textanimation";


export default function AgentSection(){

      const [agents, setAgents] = useState<AgentSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get("/agents")
      .then((res) => setAgents(res.data.data))
      .finally(() => setIsLoading(false));
  }, []);


    return (
            <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-12">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                  
                              <SectionAnimation initialY={20} delay={0} duration={1.2} amount={0.6}>
      <span className="text-brass-400 font-semibold uppercase tracking-wider">
        Our Agents
      </span>
      </SectionAnimation>
  

        <TextAnimation text='    Experienced professionals guiding every step of your journey.' className="text-4xl  TagTextBold text-gray-900 mt-3"></TextAnimation>

    </div>
        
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
              </section>
    )
}