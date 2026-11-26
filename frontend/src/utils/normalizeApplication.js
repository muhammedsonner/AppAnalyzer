/**
 * MongoDB'den dışa aktarılan apps_metadata kaydını frontend'in kullandığı
 * uygulama modeline dönüştürür.
 */
export const normalizeApplication = (metadata) => ({
  id: metadata.app_id,
  name: metadata.name,
  packageName: metadata.app_id,
  icon: metadata.icon_url,
  reviewCount: metadata.review_count ?? 0,
  rating: metadata.app_rating,
  isFree: metadata.is_free,
  analysis: {
    status: metadata.is_analyzed ? "completed" : "pending",
    overall_sentiment: metadata.overall_sentiment,
  },
});
