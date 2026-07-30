"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, Users, MessageSquare, UserPlus, Eye } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import { Skeleton } from "@/components/ui/Loading";
import apiClient from "@/lib/axiosClient";

interface DashboardData {
  totals: {
    properties: number;
    publishedProperties: number;
    agents: number;
    inquiries: number;
    newInquiries: number;
    leads: number;
    newLeads: number;
  };
  recentInquiries: Array<{
    _id: string;
    name: string;
    property: { title: string };
    createdAt: string;
  }>;
  recentLeads: Array<{
    _id: string;
    name: string;
    property: { title: string };
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get("/admin/dashboard")
      .then((res) => setData(res.data.data))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-medium text-ink-900">Dashboard</h1>
      <p className="mt-1 text-sm text-ink-400">An overview of your listings and activity.</p>

      {isLoading || !data ? (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              icon={Building2}
              label="Properties"
              value={data.totals.properties}
              hint={`${data.totals.publishedProperties} published`}
            />
            <StatCard icon={Users} label="Agents" value={data.totals.agents} />
            <StatCard
              icon={MessageSquare}
              label="Inquiries"
              value={data.totals.inquiries}
              hint={`${data.totals.newInquiries} new`}
            />
            <StatCard
              icon={UserPlus}
              label="Verified Leads"
              value={data.totals.leads}
              hint={`${data.totals.newLeads} new`}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-ink-100 bg-white p-5">
              <h2 className="font-display text-lg font-medium text-ink-900">Recent Inquiries</h2>
              <ul className="mt-3 divide-y divide-ink-100">
                {data.recentInquiries.length === 0 && (
                  <p className="py-4 text-sm text-ink-400">No inquiries yet.</p>
                )}
                {data.recentInquiries.map((i) => (
                  <li key={i._id} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-ink-800">
                      {i.name} — <span className="text-ink-400">{i.property?.title}</span>
                    </span>
                    <span className="text-xs text-ink-400">
                      {new Date(i.createdAt).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/admin/inquiries"
                className="mt-3 inline-block text-sm font-medium text-ink-600 hover:text-ink-900"
              >
                View all inquiries →
              </Link>
            </div>

            <div className="rounded-xl border border-ink-100 bg-white p-5">
              <h2 className="font-display text-lg font-medium text-ink-900">Recent Leads</h2>
              <ul className="mt-3 divide-y divide-ink-100">
                {data.recentLeads.length === 0 && (
                  <p className="py-4 text-sm text-ink-400">No leads yet.</p>
                )}
                {data.recentLeads.map((l) => (
                  <li key={l._id} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-ink-800">
                      {l.name} — <span className="text-ink-400">{l.property?.title}</span>
                    </span>
                    <span className="text-xs text-ink-400">
                      {new Date(l.createdAt).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/admin/leads"
                className="mt-3 inline-block text-sm font-medium text-ink-600 hover:text-ink-900"
              >
                View all leads →
              </Link>
            </div>
          </div>
        </>
      )}

      <div className="mt-6 flex items-center gap-1.5 text-xs text-ink-400">
        <Eye className="h-3.5 w-3.5" /> Stats refresh on page load.
      </div>
    </div>
  );
}
