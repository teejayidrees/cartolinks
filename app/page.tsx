"use client";
import React, { useState } from "react";
import { Carousel } from "@/components/carousel";
import { Header } from "@/components/header";
// import { HeroCards } from "@/components/sections/hero-cards";
import { GenerateSection } from "@/components/generateSection";
// import { Gallery } from "@/components/sections/gallery";

export default function Home() {
  const [lightMode, setLightMode] = useState(true);

  return (
    <div className="min-h-screen ">
      <Header setLightMode={setLightMode} lightMode={lightMode} />
      <Carousel lightMode={lightMode} />
      <main>
        <GenerateSection lightMode={lightMode} />
        {/* <Gallery /> */}
      </main>
    </div>
  );
}
