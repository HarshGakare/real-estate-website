"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/pages/Hero";
import ServiceSection from "@/components/pages/services";

import AgentSection from "@/components/pages/agent";

import Popularity from "@/components/pages/popularity";
import Properties from "@/components/pages/properties";

export default function HomePage() {
 
  return (
    <section className="flex flex-col">
      <Navbar />
    <HeroSection />
    <div className="relative z-20 flex flex-col bg-gray-50">
      <Popularity />
 <ServiceSection />
 <Properties />
      <AgentSection />
      <Footer />
    </div>
   
    </section>
  );
}
