"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyGrid from "@/components/property/PropertyGrid";
import AgentContactButtons from "@/components/agent/AgentContactButtons";
import { FullPageSpinner } from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import apiClient from "@/lib/axiosClient";
import type { Agent, Property } from "@/types";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function AgentProfilePage() {
  const params = useParams<{ id: string }>();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    apiClient
      .get(`/agents/${params.id}`)
      .then((res) => {
        if (cancelled) return;
        setAgent(res.data.data.agent);
        setProperties(res.data.data.properties);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <FullPageSpinner />
        <Footer />
      </div>
    );
  }

  if (notFound || !agent) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="mx-auto max-w-7xl flex-1 px-6 py-16">
          <EmptyState title="Agent not found" />
        </div>
        <Footer />
      </div>
    );
  }

  const socials = [
    { key: "facebook", url: agent.socialLinks?.facebook, Icon: Facebook },
    { key: "instagram", url: agent.socialLinks?.instagram, Icon: Instagram },
    { key: "linkedin", url: agent.socialLinks?.linkedin, Icon: Linkedin },
    { key: "twitter", url: agent.socialLinks?.twitter, Icon: Twitter },
  ].filter((s) => s.url);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-12 ">
        <div className="flex flex-col items-center gap-6 rounded-xl border border-ink-100 p-8 sm:flex-row sm:items-start">
          <div className="relative h-48 w-28 shrink-0 overflow-hidden rounded-md bg-ink-50 ">
            {agent.profileImage?.url && (
              <Image src={agent.profileImage.url} alt={agent.name} fill sizes="112px" className="object-cover object-top" />
            )}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="font-display text-2xl font-medium text-ink-900">{agent.name}</h1>
            <p className="mt-1 text-sm text-ink-400">
              {agent.propertiesCount} active listing{agent.propertiesCount === 1 ? "" : "s"}
            </p>
            <p className="mt-3 text-ink-600">{agent.bio}</p>

            {socials.length > 0 && (
              <div className="mt-3 flex justify-center gap-3 sm:justify-start">
                {socials.map(({ key, url, Icon }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-400 hover:text-ink-800"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            )}

            <div className="mt-5 max-w-md">
              <AgentContactButtons agent={agent} />
            </div>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-medium text-ink-900">Listings by {agent.name}</h2>
          <div className="mt-5">
            <PropertyGrid properties={properties} isLoading={false} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
