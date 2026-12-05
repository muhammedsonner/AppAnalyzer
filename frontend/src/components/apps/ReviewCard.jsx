import { Star } from "lucide-react";

const ReviewCard = ({ text, rating = 5, date = "19.03.1903" }) => {
  return (
    <article className="mx-0 sm:mx-10 rounded-xl border border-border bg-surface p-5 text-foreground shadow-sm">
      <div className="flex items-center gap-2">
        {/* yıldızlar */}
        <div className="flex items-center">
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              size={18}
              className={
                index < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-transparent text-gray-400"
              }
            />
          ))}
        </div>
        <span className="text-sm text-muted">{date}</span>
      </div>
      <p className="mt-3 leading-relaxed text-muted">
        {text || "Henüz yorum metni bulunmuyor."}
      </p>
    </article>
  );
};

export default ReviewCard;
