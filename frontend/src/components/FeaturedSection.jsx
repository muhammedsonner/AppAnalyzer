import React from "react";
import SectionHeading from "./SectionHeading";
import AppGrid from "./AppGrid";
import { Link } from "react-router-dom";
import { applications } from "../data/applications";

const featuredTitle = "Öne Çıkan Uygulamalar";
const featuredDescription = "En çok değerlendirilen ve popüler uygulamalar.";

const FeaturedSection = ({ applications = [] }) => {
  return (
    <>
      <section className="w-full">
        <div className="mx-auto max-w-7xl px-6 py-12">
          {/* SECTION HEADER */}
          <div className="flex items-end justify-between mb-8">
            <SectionHeading
              title={featuredTitle}
              description={featuredDescription}
              t_size="text-xl"
            />
            <Link
              to="/applications"
              className="inline-flex items-center gap-2 self-end whitespace-nowrap hover:underline"
            >
              <span className="hidden sm:inline">Tüm Uygulamalar</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          {/* APPLICATION GRID */}
          <AppGrid applications={applications.slice(0, 6)} />
        </div>
      </section>
    </>
  );
};

export default FeaturedSection;
