"use client";

import MouseGlowEffect from "@/components/MouseGlowEffect";
import SocialSidebar from "@/components/SocialSidebar";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import Stats from "@/components/Stats";
import Audience from "@/components/Audience";
import TradingJournal from "@/components/TradingJournal";
import Team from "@/components/Team";
import ContentSection from "@/components/ContentSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <MouseGlowEffect />
      <SocialSidebar />
      <Hero />
      <WhoWeAre />
      <Stats />
      <Audience />
      <TradingJournal />
      <Team />
      <ContentSection />
      <FinalCTA />
      <Footer />
    </>
  );
}
