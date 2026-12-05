import { useEffect, useRef, useState } from "react";
import AppDetail from "../components/apps/AppDetail";
import SummaryText from "../components/apps/SummaryText";
import ReviewCard from "../components/apps/ReviewCard";
import SectionHeading from "../components/common/SectionHeading";
import { MoveLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getApplicationById, getApplicationReviews } from "../api/applications";

const REVIEWS_PER_PAGE = 20;

const ApplicationDetailPage = () => {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [reviewsPage, setReviewsPage] = useState({ items: [], total: 0 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const reviewsSectionRef = useRef(null);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    reviewsSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // farklı uygulamaya girince sayfa numarasını sıfırlar ve detayı çeker
  useEffect(() => {
    setPage(1);
    setLoading(true);
    setError(null);
    const controller = new AbortController();

    getApplicationById(id, { signal: controller.signal })
      .then((data) => setApp(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [id]);

  // sayfa veya uygulama değişince yorumları çeker
  useEffect(() => {
    const controller = new AbortController();

    getApplicationReviews(
      id,
      { page, limit: REVIEWS_PER_PAGE },
      { signal: controller.signal },
    )
      .then((data) => setReviewsPage(data))
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      });
    return () => controller.abort();
  }, [id, page]);

  const totalPages = Math.max(
    1,
    Math.ceil(reviewsPage.total / REVIEWS_PER_PAGE),
  );

  if (loading)
    return <p className="py-12 text-center text-muted">Yükleniyor...</p>;

  if (error) return <p className="py-12 text-center text-rose-600">{error}</p>;

  return (
    <div className="mx-auto max-w-7xl grid gap-4 px-4 py-6 sm:px-6 bg-background">
      {/* BACK TO ALL APPS BUTTON */}
      <div className="flex border w-fit p-2 rounded-full text-foreground bg-surface hover:text-accent-hover">
        <Link
          to="/applications"
          className="flex items-center gap-x-2 hover:cursor-pointer"
        >
          <MoveLeft size={16} /> Tüm Uygulamalar
        </Link>
      </div>
      <AppDetail app={app} />
      <section className="grid gap-4" aria-labelledby="summary-heading">
        <SectionHeading
          id="summary-heading"
          title="Değerlendirme Özeti"
          description="Uygulama yorumlarının genel duygu ve değerlendirme özeti."
          t_size="text-2xl sm:text-3xl"
        />
        <SummaryText summaryText={app?.analysis?.summary_text} />
      </section>
      <section
        ref={reviewsSectionRef}
        className="grid gap-4 scroll-mt-28"
        aria-labelledby="reviews-heading"
      >
        <SectionHeading
          id="reviews-heading"
          title="Kullanıcı Yorumları"
          description={`Toplam ${reviewsPage.total.toLocaleString("tr-TR")} yorum`}
          t_size="text-2xl sm:text-3xl"
        />
        {reviewsPage.items.map((review) => (
          <ReviewCard
            key={review.review_id}
            text={review.text}
            rating={review.rating}
            date={review.date}
          />
        ))}
        {/* sayfalama işlemleri */}
        <div className="flex items-center justify-center gap-4 py-4">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => handlePageChange(page - 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-40 cursor-pointer"
          >
            Önceki
          </button>
          <span className="text-sm text-muted">
            Sayfa {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => handlePageChange(page + 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-40 cursor-pointer"
          >
            Sonraki
          </button>
        </div>
      </section>
    </div>
  );
};

export default ApplicationDetailPage;
