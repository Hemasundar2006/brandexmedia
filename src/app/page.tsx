"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { OpeningSplash } from "@/components/OpeningSplash";
import { HeroSection } from "@/components/HeroSection";
import { LogoMarquee } from "@/components/LogoMarquee";
import { CorePillarsSection } from "@/components/CorePillarsSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { BookDemoSection } from "@/components/BookDemoSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { Footer } from "@/components/Footer";
import { BookDemoModal } from "@/components/BookDemoModal";

export default function Home() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Digital Marketing",
    "Production Studio",
  ]);

  const handleSelectService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName) ? prev : [...prev, serviceName]
    );
  };

  const handleToggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050705] text-white">
      <OpeningSplash />
      <Header onBookDemo={() => setDemoOpen(true)} />

      <main className="flex-1">
        <HeroSection onBookDemo={() => setDemoOpen(true)} />
        <LogoMarquee />
        <CorePillarsSection onSelectService={handleSelectService} />
        <CaseStudiesSection />
        <BookDemoSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
        />
        <LeadershipSection />
      </main>

      <Footer onBookDemo={() => setDemoOpen(true)} />

      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
