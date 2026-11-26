import placeholder from "../assets/placeHolder.svg";
import { Star } from "lucide-react";

const sentimentStyles = {
  positive: {
    label: "Pozitif",
    className: "bg-emerald-100 text-emerald-800",
  },
  negative: {
    label: "Negatif",
    className: "bg-rose-100 text-rose-800",
  },
  neutral: {
    label: "Nötr",
    className: "bg-amber-100 text-amber-800",
  },
};

const AppCard = ({ app }) => {
  const sentiment =
    app.analysis?.status === "completed"
      ? sentimentStyles[app.analysis.overall_sentiment]
      : null;

  const currentSentiment = sentiment ?? {
    label: "-",
    className: "bg-slate-100 text-slate-600",
  };

  return (
    <article className="flex flex-col gap-6 rounded-xl border p-5">
      {/* ÜST BÖLÜM */}
      <div className="flex items-center gap-4">
        <img
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = placeholder;
          }}
          src={app.icon || placeholder}
          alt={`${app.name} ikonu`}
          className="size-14 shrink-0 rounded-2xl object-contain"
        />

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg truncate">{app.name}</h3>
          <p className="font-mono text-xs text-gray-500 truncate">
            {app.packageName}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-2 text-sm font-medium ${currentSentiment.className}`}
        >
          {currentSentiment.label}
        </span>
      </div>

      {/* ALT BÖLÜM */}
      <div className="flex justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-gray-600">Google Play Puanı</p>
          <span className="flex items-center gap-1.5">
            ⭐ {typeof app.rating === "number" ? app.rating.toFixed(1) : "—"}
          </span>
        </div>

        <div className="flex flex-col items-end gap-1">
          <p className="text-sm text-gray-600">İncelenen yorum</p>
          <span>{Number(app.reviewCount ?? 0).toLocaleString("tr-TR")}</span>
        </div>
      </div>
    </article>
  );
};

export default AppCard;
