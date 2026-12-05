import React from "react";
import SectionHeading from "../common/SectionHeading";
import AppGrid from "../apps/AppGrid";
import { Link } from "react-router-dom";

const featuredTitle = "Öne Çıkan Uygulamalar";
const featuredDescription = "En çok değerlendirilen ve popüler uygulamalar.";

const FeaturedSection = ({ applications = [] }) => {
  return (
    <>
      <section className="w-full bg-background">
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
              className="inline-flex items-center gap-2 self-end whitespace-nowrap"
            >
              <span className="hidden sm:inline text-accent hover:text-accent-hover">
                Tüm Uygulamalar →
              </span>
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
