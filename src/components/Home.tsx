"use client";

import React, { useState } from "react";
import { I18nProvider } from "@/i18n/context";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/en";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandMarquee from "@/components/BrandMarquee";
import GenesisOffer from "@/components/GenesisOffer";
import LaunchModes from "./LaunchModes";
import Protections from "@/components/Protections";
import ProtocolScroll from "@/components/ProtocolScroll";
import SafetyVerifier from "@/components/SafetyVerifier";
import FeeCalculator from "@/components/FeeCalculator";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import Roadmap from "@/components/Roadmap";
import FAQ from "@/components/FAQ";
import Partner from "@/components/Partner";
import Footer from "@/components/Footer";
import ApplicationModal from "@/components/ApplicationModal";
import GSAPScrollController from "@/components/GSAPScrollController";

export default function Home({ locale, dict }: { locale: Locale; dict: Dict }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <I18nProvider locale={locale} dict={dict}>
      <GSAPScrollController />

      <Navbar onOpenModal={() => setIsModalOpen(true)} />

      <main className="flex-1">
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <BrandMarquee />
        <LaunchModes />
        <Protections />
        <ProtocolScroll />
        <GenesisOffer onOpenModal={() => setIsModalOpen(true)} />
        <SafetyVerifier />
        <FeeCalculator />
        <ComparisonMatrix />
        <Roadmap />
        <FAQ />
        <Partner />
      </main>

      <Footer onOpenModal={() => setIsModalOpen(true)} />

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </I18nProvider>
  );
}
