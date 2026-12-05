import HeroSection from "../components/home/HeroSection";
import FeaturedSection from "../components/home/FeaturedSection";
import { useEffect, useState } from "react";
import { getApplications } from "../api/applications";

const HomePage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getApplications(
      { sort: "popular", limit: 6 },
      { signal: controller.signal },
    )
      .then((data) => setApplications(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <>
      <main>
        <HeroSection />

        {error ? (
          <p className="py-8 text-center text-rose-600">{error}</p>
        ) : loading ? (
          <p className="py-8 text-center text-muted">Yükleniyor...</p>
        ) : (
          <FeaturedSection applications={applications} />
        )}
      </main>
    </>
  );
};

export default HomePage;
