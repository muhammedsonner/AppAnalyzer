import React from "react";
import SectionHeading from "./SectionHeading";
import SearchBar from "./SearchBar";
import bigPlaceHolder from "../assets/placeholder592x274.svg";

const heroTitle = "Popüler uygulamaları keşfet ve analiz et";
const heroDescription =
  "Kullanıcı yorumları, puanlar ve kategori bazlı analizlerle uygulamalar hakkında daha bilinçli kararlar ver.";

const HeroSection = () => {
  return (
    <>
      <section className="w-full bg-[#fffcf6]">
        {/* SECTION CONTAINER */}
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16">
          {/* 2 KLOLNLU LAYOUT */}
          <div className="grid grid-cols-1 items-centergap-8 md:grid-cols-2 md:gap-12">
            {/* SOL GRUP */}
            <div className="flex flex-col items-start gap-4">
              <div className="flex bg-[#b9e1e1] rounded-lg px-1.5 py-1 text-sm">
                Uygulama Analizi
              </div>
              <SectionHeading
                title={heroTitle}
                as="h1"
                description={heroDescription}
                t_size="text-5xl"
              />
              {/* SEARCH BAR */}
              <SearchBar />
            </div>
            {/* SAĞ GRUP */}
            <div className="mt-6 flex justify-center md:mt-0">
              <img
                src={bigPlaceHolder}
                alt=""
                className="h-auto w-full max-w-148 object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
