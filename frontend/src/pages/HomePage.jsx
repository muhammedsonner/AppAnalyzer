import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturedSection from "../components/FeaturedSection";
import { applications } from "../data/applications";

const HomePage = () => {
  return (
    <>
      <main>
        <HeroSection />

        <FeaturedSection applications={applications} />
      </main>
    </>
  );
};

export default HomePage;
