import { useState, useEffect } from "react";

import SectionHeading from "../components/common/SectionHeading";
import AppGrid from "../components/apps/AppGrid";
import FilterDropdown from "../components/filters/FilterDropdown";
import NumberRangeFilter from "../components/filters/NumberRangeFilter";
import SearchBar from "../components/common/SearchBar";

import { getApplications } from "../api/applications";

import {
  sentimentOptions,
  pricingOptions,
  sortOptions,
} from "../constants/filterOptions";

const title = "Tüm Uygulamalar";

const description =
  "Uygulamaları puanlarına, incelenen yorum sayılarına ve duygu analizlerine göre keşfet.";

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [minReviewCount, setMinReviewCount] = useState("");
  const [maxReviewCount, setMaxReviewCount] = useState("");
  const [minRating, setMinRating] = useState("");
  const [maxRating, setMaxRating] = useState("");
  const [sentimentRange, setSentimentRange] = useState("");
  const [pricing, setPricing] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    getApplications({}, { signal: controller.signal })
      .then((data) => setApplications(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  // Uygulamaları filtrele.
  const filteredApplications = applications.filter((app) => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase("tr-TR");
    const matchesSearch =
      !normalizedQuery ||
      app.name.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
      app.packageName.toLocaleLowerCase("tr-TR").includes(normalizedQuery);

    // Yorum sayısı kontrolü
    const matchesReview =
      (minReviewCount === "" || app.reviewCount >= Number(minReviewCount)) &&
      (maxReviewCount === "" || app.reviewCount <= Number(maxReviewCount));

    // Google Play puanı kontrolü
    const matchesRating =
      (minRating === "" || app.rating >= Number(minRating)) &&
      (maxRating === "" || app.rating <= Number(maxRating));

    // Duygu durumu kontrolü
    const matchesSentiment =
      !sentimentRange ||
      (sentimentRange === "pending"
        ? app.analysis?.status === "pending"
        : app.analysis?.status === "completed" &&
          app.analysis?.overall_sentiment === sentimentRange);

    const matchesPricing =
      !pricing ||
      (pricing === "free" ? app.isFree === true : app.isFree === false);

    return (
      matchesSearch &&
      matchesReview &&
      matchesRating &&
      matchesSentiment &&
      matchesPricing
    );
  });

  const sortedApplications = [...filteredApplications].sort(
    (firstApp, secondApp) => {
      const firstRating = Number(firstApp.rating);
      const secondRating = Number(secondApp.rating);
      const firstHasRating = Number.isFinite(firstRating);
      const secondHasRating = Number.isFinite(secondRating);

      if (sortBy === "name-desc") {
        return secondApp.name.localeCompare(firstApp.name, "tr");
      }

      if (sortBy === "rating-asc" || sortBy === "rating-desc") {
        // Puanı henüz çekilmemiş uygulamalar her zaman listenin sonunda kalır.
        if (!firstHasRating && !secondHasRating) return 0;
        if (!firstHasRating) return 1;
        if (!secondHasRating) return -1;

        return sortBy === "rating-asc"
          ? firstRating - secondRating
          : secondRating - firstRating;
      }

      if (sortBy === "reviews-desc") {
        return secondApp.reviewCount - firstApp.reviewCount;
      }

      if (sortBy === "reviews-asc") {
        return firstApp.reviewCount - secondApp.reviewCount;
      }

      return firstApp.name.localeCompare(secondApp.name, "tr");
    },
  );

  // En az bir filtre seçilmiş mi?
  const hasActiveFilters =
    searchQuery !== "" ||
    minReviewCount !== "" ||
    maxReviewCount !== "" ||
    minRating !== "" ||
    maxRating !== "" ||
    sentimentRange !== "" ||
    pricing !== "" ||
    sortBy !== "";

  // Bütün filtreleri sıfırla.
  const resetFilters = () => {
    setSearchQuery("");
    setMinReviewCount("");
    setMaxReviewCount("");
    setMinRating("");
    setMaxRating("");
    setSentimentRange("");
    setPricing("");
    setSortBy("");
  };

  return (
    <main className="w-full min-w-0 bg-background">
      {/* HEADING */}
      <section className="w-full">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
          <SectionHeading title={title} as="h1" description={description} />
        </div>
      </section>

      {/* FILTERS */}
      <section className="w-full">
        <div className="mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6">
          <div className="mb-5 max-w-2xl ">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          <div className="flex w-full flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div className="flex w-full flex-wrap items-end gap-3">
              <NumberRangeFilter
                title="İncelenen yorum sayısı"
                minValue={minReviewCount}
                maxValue={maxReviewCount}
                onMinChange={setMinReviewCount}
                onMaxChange={setMaxReviewCount}
                min="0"
              />

              <NumberRangeFilter
                title="Puan"
                minValue={minRating}
                maxValue={maxRating}
                onMinChange={setMinRating}
                onMaxChange={setMaxRating}
                min="1"
                max="5"
                step="0.1"
              />

              <div className="w-full sm:w-44">
                <p className="mb-1.5 text-sm font-medium text-gray-700">
                  İnceleme notu
                </p>
                <FilterDropdown
                  title="Tümü"
                  options={sentimentOptions}
                  value={sentimentRange}
                  onChange={setSentimentRange}
                />
              </div>

              <div className="w-full sm:w-44">
                <p className="mb-1.5 text-sm font-medium text-gray-700">
                  Ücret durumu
                </p>
                <FilterDropdown
                  title="Tümü"
                  options={pricingOptions}
                  value={pricing}
                  onChange={setPricing}
                />
              </div>

              {/* RESET BUTTON */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mb-1.5 cursor-pointer text-sm text-gray-600 underline text-center underline-offset-4 hover:text-black"
                >
                  Sıfırla
                </button>
              )}
            </div>

            <div className="w-full sm:w-44">
              <p className="mb-1.5 text-sm font-medium text-gray-700">Sırala</p>
              <FilterDropdown
                title="Sırala"
                options={sortOptions}
                value={sortBy}
                onChange={setSortBy}
                allowDeselect={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* APP LIST */}
      <section className="w-full">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
          <p className="mb-4 text-sm text-muted">
            {sortedApplications.length} uygulama bulundu
          </p>
          {sortedApplications.length > 0 ? (
            <AppGrid applications={sortedApplications} />
          ) : (
            <div className="py-16 text-center">
              <p className="text-muted">
                x Seçtiğiniz filtrelere uygun uygulama bulunamadı.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default ApplicationsPage;
