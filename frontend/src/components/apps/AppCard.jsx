import { useState } from "react";
import { Smartphone } from "lucide-react";
import { Link } from "react-router-dom";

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
  const [failedIcon, setFailedIcon] = useState(null);
  const showFallback = !app.icon || failedIcon === app.icon;

  const sentiment =
    app.analysis?.status === "completed"
      ? sentimentStyles[app.analysis.overall_sentiment]
      : null;

  const currentSentiment = sentiment ?? {
    label: "-",
    className: "bg-slate-100 text-slate-600",
  };

  return (
    <Link to={`/applications/${app.id}`} className="block">
      <article
        className="flex flex-col gap-6 rounded-xl bg-surface border border-border 
      p-5 hover:border-accent hover:bg-surface-secondary"
      >
        {/* ÜST BÖLÜM */}
        <div className="flex items-center gap-4">
          {showFallback ? (
            <div
              className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-secondary text-muted"
              aria-hidden="true"
            >
              <Smartphone className="size-7" />
            </div>
          ) : (
            <img
              onError={() => setFailedIcon(app.icon)}
              src={app.icon}
              alt={`${app.name} ikonu`}
              className="size-14 shrink-0 rounded-2xl object-contain"
            />
          )}

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-lg truncate">
              {app.name}
            </h3>
            <p className="font-mono text-xs text-muted truncate">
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
            <p className="text-sm text-muted">Google Play Puanı</p>
            <span className="flex items-center gap-1.5 text-foreground">
              ⭐ {typeof app.rating === "number" ? app.rating.toFixed(1) : "—"}
            </span>
          </div>

          <div className="flex flex-col items-end gap-1">
            <p className="text-sm text-muted">İncelenen yorum</p>
            <span className="text-foreground">
              {Number(app.reviewCount ?? 0).toLocaleString("tr-TR")}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default AppCard;
