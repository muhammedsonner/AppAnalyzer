export const reviewOptions = [
  { label: "0–999", value: "0-999", min: 0, max: 999 },
  { label: "1.000–1.999", value: "1000-1999", min: 1000, max: 1999 },
  { label: "2.000–2.999", value: "2000-2999", min: 2000, max: 2999 },
  { label: "3.000–3.999", value: "3000-3999", min: 3000, max: 3999 },
  { label: "4.000–5.000", value: "4000-5000", min: 4000, max: 5000 },
];

export const ratingOptions = [
  { label: "1.0–1.9", value: "1.0-1.9", min: 1.0, max: 1.9 },
  { label: "2.0–2.9", value: "2.0-2.9", min: 2.0, max: 2.9 },
  { label: "3.0–3.9", value: "3.0-3.9", min: 3.0, max: 3.9 },
  { label: "4.0–4.4", value: "4.0-4.4", min: 4.0, max: 4.4 },
  { label: "4.5–5.0", value: "4.5-5.0", min: 4.5, max: 5.0 },
];

export const sentimentOptions = [
  { label: "Pozitif", value: "positive" },
  { label: "Negatif", value: "negative" },
  { label: "Nötr", value: "neutral" },
  { label: "Analiz Edilmedi", value: "pending" },
];

export const pricingOptions = [
  { label: "Ücretsiz", value: "free" },
  { label: "Ücretli", value: "paid" },
];

export const sortOptions = [
  { label: "Varsayılan", value: "" },
  { label: "A → Z", value: "name-asc" },
  { label: "Z → A", value: "name-desc" },
  { label: "1 → 5", value: "rating-asc" },
  { label: "5 → 1", value: "rating-desc" },
  { label: "Yorum Sayısı Azalan", value: "reviews-desc" },
  { label: "Yorum Sayısı Artan", value: "reviews-asc" },
];
